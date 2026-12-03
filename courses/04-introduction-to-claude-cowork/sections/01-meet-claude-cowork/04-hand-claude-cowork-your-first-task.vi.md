# 1.4 — Giao nhiệm vụ đầu tiên cho Claude Cowork

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 1:** Làm quen với Claude Cowork
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop
- **Bản tiếng Anh gốc:** [`04-hand-claude-cowork-your-first-task.en.md`](./04-hand-claude-cowork-your-first-task.en.md)

---

###

## Bạn sẽ học được gì

*Thời lượng ước tính: 24 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Thực hiện một tác vụ Cowork từ đầu đến cuối (end-to-end): từ giao việc, điều hướng giữa chừng cho đến rà soát kết quả cuối cùng

- Trả lời các câu hỏi làm rõ của Cowork theo cách giúp tạo ra kết quả đầu ra tốt hơn

- Điều chỉnh hướng đi kịp thời khi Claude đi chệch hướng

## Xem quy trình thực tế từ đầu đến cuối

Video này trình bày một công việc thực tế xuyên suốt từ lúc giao việc đến khi ra thành phẩm: câu prompt, những câu hỏi làm rõ của Claude, thời điểm người dùng điều hướng lại giữa chừng và kết quả hoàn chỉnh ở cuối quy trình. Hãy chú ý nhịp làm việc — nó ít giống việc nhắn lệnh cho một chatbot mà giống như việc giao đầu bài cho một đồng nghiệp thông minh, người sẽ tập trung xử lý công việc rồi quay lại với sản phẩm đã hoàn thành.

### Điểm cốt lõi cần nhớ

- **Claude sẽ hỏi trước khi bắt tay vào làm.** Hầu hết các tác vụ phức tạp đều bắt đầu bằng một hoặc hai câu hỏi làm rõ. Đây là cách Claude lấp đầy những khoảng trống ngữ cảnh trước khi làm việc, chứ không phải sự rườm rà cản trở.

- **Bạn có thể điều hướng giữa chừng.** Nếu thấy Claude đang đi sai hướng, hãy can thiệp ngay. Bạn không cần phải đợi nó làm xong rồi mới bắt đầu lại từ đầu.

- **Thành phẩm cuối cùng là tệp kết quả (artifact), không phải đoạn chat.** Claude sẽ chỉnh sửa trực tiếp các tệp trên máy tính của bạn. Nhiệm vụ của bạn ở bước cuối là rà soát lại giống như cách bạn kiểm tra bài làm của một đồng nghiệp.

## Giao nhiệm vụ đầu tiên của bạn

Bạn đã chọn một tác vụ ở các bài học trước. Giờ là lúc giao nó ra khỏi tay bạn. Hãy mở Claude, chọn nơi chứa ngữ cảnh cho tác vụ (một thư mục trên máy tính nếu bạn dùng ứng dụng desktop, hoặc một Project nếu không), bật các Connectors chứa ngữ cảnh liên quan đến tác vụ và viết prompt của bạn.

Một prompt tốt cho Cowork cần đáp ứng ba yếu tố:

- **Nêu rõ sản phẩm đầu ra.** "Một bản tóm tắt một trang", "một slide cho buổi họp QBR", "một danh sách xếp hạng kèm ghi chú cho từng ứng viên". Việc chỉ rõ định dạng và độ dài sẽ giúp bạn đỡ mất công tạo lại.

- **Nêu rõ dữ liệu đầu vào.** Thư mục nào, kênh nào, khoảng thời gian nào, ứng dụng nào. Cowork chỉ làm tốt ngang tầm với ngữ cảnh mà bạn chỉ định cho nó.

- **Nêu rõ các chi tiết bổ sung hoặc sắc thái đặc thù mà Claude cần biết để hoàn thành công việc.** *"Tôi muốn xem các kịch bản cơ sở, khả quan nhất và xấu nhất, trong đó có tính đến 3 địa điểm mới mà chúng tôi đã mở vào Q3 năm ngoái."* Câu này định hướng cho Claude về loại kết quả bạn đang tìm kiếm, đồng thời cung cấp những thông tin chuyên môn quan trọng mà Claude có thể không tự nhận ra.

Hãy tự xây dựng một prompt mẫu cho Cowork trong phần tương tác dưới đây.

Xây dựng prompt

Sản phẩm đầu ra

bản ghi nhớ 4 trang · slide cho buổi họp QBR · danh sách xếp hạng kèm ghi chú

Dữ liệu đầu vào

Thư mục Q3 Competitive Review · bản ghi nhớ quý trước làm mẫu định dạng · chỉ dùng các tệp PDF cuộc gọi phân tích

Chi tiết đặc thù

dành cho ban điều hành tại buổi họp chiến lược — giúp họ quyết định gói giá mới · mở đầu bằng đề xuất chính · đánh dấu mọi thông tin chưa thể kiểm chứng

Nhập tin nhắn…

Hỏi Sonnet 4.6

Nếu bạn bỏ trống một hàng, Cowork thường sẽ hỏi lại bạn thông tin đó.

Nếu bạn đã quen nhắn lệnh cho chatbot, cách này sẽ có cảm giác tốn công chuẩn bị ban đầu hơn — đúng là như vậy. Đổi lại, phần lớn quá trình trao đổi qua lại diễn ra ngay từ đầu trước khi Claude bắt tay vào làm, thay vì kéo dài qua năm lượt chỉnh sửa kiểu "à mà bạn có thể thêm..."

## Trả lời các câu hỏi làm rõ

Claude sẽ đặt câu hỏi để làm rõ mọi điểm còn mơ hồ về mục tiêu của bạn trước khi bắt đầu làm việc. Khi chat thông thường, bạn phối hợp từng bước — ngữ cảnh xuất hiện qua từng lượt trao đổi. Còn khi giao việc cho Cowork, Claude sẽ tự xử lý và quay lại với một artifact hoàn chỉnh. Bất kỳ điều gì có thể khiến nó vướng mắc — tức những khoảng trống trong mức độ hiểu bài — đều được đưa ra thành câu hỏi trước khi nó bắt tay vào thực hiện.

Phần lớn các câu hỏi rất đơn giản: Claude đưa ra vài lựa chọn và bạn chỉ cần nhấp vào phương án phù hợp. Nếu không có lựa chọn nào khớp, bạn có thể tự trả lời bằng lời của mình.

Dưới đây là một số ví dụ về các câu hỏi bạn có thể nhận được từ Cowork sau khi gửi prompt vừa tạo ở trên.

Cowork đang hỏi bạn một vài điều

### Tôi thấy có hai bản ghi nhớ trong thư mục này — *Q2-board-memo.docx* và *Q2-board-memo-FINAL.docx*. **Tôi nên bám theo bản nào?**

1 / 4

1. Q2-board-memo-FINAL.docx (Khuyên dùng) · 2. Q2-board-memo.docx · 3. Bản nào cũng được — cả hai khá giống nhau

Bỏ qua

↑↓ để di chuyển · Enter để chọn · Esc để bỏ qua

Chọn một câu trả lời để xem điều đó truyền đạt gì cho Cowork.

## Điều hướng giữa chừng

Hãy theo dõi kế hoạch và tiến độ của Cowork trong lúc nó làm việc. Nếu thấy nó đang đi chệch hướng — sai nguồn, sai định dạng, sai giọng văn — hãy ngắt ngang ngay. Bạn cũng có thể dừng hẳn lượt chạy nếu nó lệch hướng quá nhiều, tinh chỉnh lại prompt và chạy lại dựa trên những gì bạn vừa rút kinh nghiệm. Thói quen của hầu hết mọi người khi dùng chat là đợi phản hồi xong xuôi rồi mới tạo lại. Hãy bỏ thói quen đó. Cowork được thiết kế để điều chỉnh hướng đi ngay trong quá trình chạy, và chi phí để chuyển hướng là rất thấp.

Hãy thử điều hướng tác vụ mẫu dưới đây và xem cách Claude phản hồi.

Điều hướng giữa chừng

Hãy giúp tôi soạn bản ghi nhớ phân tích cạnh tranh Q3 cho buổi họp chiến lược của ban lãnh đạo.

Tôi sẽ đọc các tệp PDF cuộc gọi phân tích và bản ghi nhớ quý trước, đối chiếu các thay đổi về giá của từng đối thủ với ghi chú định vị của chúng ta, sau đó soạn thảo theo mẫu bản ghi nhớ hội đồng Q2.

Đã đọc 3 tệp, tìm kiếm 2 thư mục ›

Đang viết bản nháp · phần 2 / 4 ›

Tiến độ

Đọc các tệp PDF nguồn và bản ghi nhớ quý trước

Đối chiếu các thay đổi về giá

Phác thảo ba động thái của đối thủ

4. Đang soạn thảo theo mẫu bản ghi nhớ hội đồng Q2

5. Rà soát lại theo prompt ban đầu

Nhập tin nhắn… (nhấp Gửi để điều hướng giữa chừng)

Gửi

Đặt lại

## Rà soát thành phẩm cuối cùng

Khi Claude hoàn tất, bạn có thể xem trước tệp ngay trong ứng dụng. Tệp đó cũng nằm sẵn trong thư mục của bạn, nên bạn có thể mở trực tiếp để kiểm tra.

Hãy rà soát bản nháp đó như cách bạn đọc bài của một người bạn tin tưởng nhưng chưa hoàn toàn hiểu rõ năng lực — tức là luôn giữ sự tỉnh táo và đánh giá kỹ lưỡng. Những điều cần kiểm tra, đặc biệt trong vài lần đầu:

- **Nó có đáp ứng đúng mục tiêu thực tế không?** Hay nó lại tạo ra thứ gì đó hơi khác so với yêu cầu của bạn?

- **Các thông tin thực tế có chính xác không?** Nếu Claude trích dẫn sự kiện hoặc số liệu, hãy đối chiếu lại với tài liệu gốc để xác nhận tính chính xác. Bắt đầu bằng cách yêu cầu Claude chỉ rõ những tài liệu nó đã lấy thông tin, sau đó tự mình kiểm tra lại.

- **Có chi tiết nào nghe như bịa đặt không?** Một ngày tháng, tên riêng hoặc trích dẫn cụ thể mà bạn không thể truy xuất từ dữ liệu đầu vào là một dấu hiệu cảnh báo, chứ không phải điểm cộng.

Nếu bản nháp nhìn chung đã ổn, hãy chỉ cho Claude biết cần sửa chỗ nào thay vì làm lại từ đầu. Claude ghi nhớ ngữ cảnh cuộc trò chuyện và chỉnh sửa nhanh hơn nhiều so với việc tạo lại toàn bộ.

Nếu bản nháp sai ở phần cốt lõi, nghĩa là prompt ban đầu đã thiếu mảnh ghép ngữ cảnh then chốt. Hãy chỉ cho Claude ngữ cảnh mới đó và yêu cầu nó điều chỉnh lại.

## Thực hành ngay

Hãy lấy tác vụ bạn đã xác định ở Bài 3 — hoặc chọn một tác vụ ngay bây giờ. Giao nó cho Cowork theo đúng quy trình bạn vừa tìm hiểu: nêu rõ sản phẩm đầu ra, dữ liệu đầu vào và các chi tiết đặc thù; trả lời cụ thể các câu hỏi làm rõ; điều hướng nếu thấy lệch hướng; và rà soát kết quả một cách tỉnh táo. Lần chạy đầu tiên chính là lần mang lại cho bạn nhiều bài học nhất.

## Tiếp theo là gì

Vậy là bạn đã thực hiện xong một lần. Ở Học phần 2, bạn sẽ bắt đầu biến Cowork thành công cụ *của riêng mình* — lưu giữ những ngữ cảnh hiệu quả, các quy trình làm việc muốn lặp lại và kiến thức chuyên môn mà nhóm bạn tin dùng, để không phải cung cấp lại từ đầu mỗi khi bắt đầu một tác vụ.

---

## Phụ đề / Lời giảng Video

Đính chính: Danh sách các gói dịch vụ được nhắc trong video còn thiếu gói Ultra. Từ nằm trong dấu ngoặc vuông ở mốc 0:30 dùng để hiệu đính lại lời nói trong video.

Claude Cowork hiện diện ngay tại nơi công việc của bạn diễn ra và cho phép bạn giao trọn vẹn các tác vụ cho Claude. Nếu tài liệu nằm trên máy tính, Claude có thể tìm và chỉnh sửa nó. Nếu nằm trên đám mây, Claude kết nối thông qua các dịch vụ như Google Drive, Notion và Slack. Nếu ở trên trình duyệt, Claude cũng có mặt nhờ Claude in Chrome. Bạn chỉ cần mô tả việc cần làm và Claude sẽ thực hiện. Bạn có thể theo dõi quá trình làm việc, điều hướng khi cần thiết, hoặc rời đi và quay lại nhận kết quả.

Claude Cowork đã chính thức khả dụng trong ứng dụng Claude Desktop trên macOS và Windows dành cho người dùng các gói Pro, Max, [Ultra,] Team và Enterprise. Để bắt đầu, hãy mở Claude Desktop và nhấp vào thẻ Cowork. Trong một cuộc trò chuyện Claude thông thường, bạn làm việc cùng Claude theo từng bước. Còn trong Cowork, bạn bàn giao tác vụ và Claude sẽ lo phần còn lại trong khi bạn tập trung vào các công việc khác.

Đầu tiên, hãy cấp cho Claude quyền truy cập vào một thư mục trên máy tính của bạn. Chọn đường dẫn thư mục hoặc Project mà bạn muốn Claude thao tác. Hệ thống sẽ xin phép trước khi thực hiện thay đổi trên hệ thống tệp của bạn. Giờ đây, Claude có thể đọc, tạo và chỉnh sửa trực tiếp các tệp trong thư mục đó. Bạn có thể đánh dấu yêu thích những thư mục hay dùng nhất hoặc chọn nhiều thư mục để kết nối các nguồn dữ liệu rời rạc.

Thứ hai, hãy kết nối các công cụ của bạn. Cowork hỗ trợ các Connectors giúp liên kết Claude với nhiều dịch vụ khác nhau. Nhờ đó, Claude có thể lấy ngữ cảnh trực tiếp từ nơi công việc của bạn vốn đang lưu trữ.

Thứ ba, nếu bạn đã thiết lập Claude in Chrome, Cowork có thể sử dụng công cụ này cho các tác vụ trên trình duyệt như đọc trang web, trích xuất dữ liệu từ các trang và điều hướng qua lại giữa các thẻ (tab).

Trong phần Settings, bạn cũng có thể nhấn vào tab Cowork để thiết lập các hướng dẫn chung áp dụng cho mọi phiên làm việc, chẳng hạn như ngữ cảnh về vai trò của bạn hoặc yêu cầu tạo file dưới dạng tài liệu Word thay vì markdown.

Có một điều cần lưu ý là các phiên Cowork của bạn được lưu cục bộ trên thiết bị, và ứng dụng desktop cần luôn được mở trong suốt quá trình Claude thực hiện tác vụ.

Hãy bắt đầu với một ví dụ thật đơn giản để thấy cách Claude làm việc trực tiếp với các file cục bộ của bạn. Giả sử bạn có một thư mục Downloads chứa đầy đủ các loại file tích tụ qua nhiều tháng: PDF, bảng tính, ảnh chụp màn hình và các file trùng lặp — đủ thứ lộn xộn. Bạn kết nối thư mục đó và yêu cầu Claude: "Hãy sắp xếp lại thư mục Downloads của tôi. Quét toàn bộ nội dung và đề xuất một kế hoạch." "Bao gồm các danh mục cần tạo, cách phân loại file, quy ước đặt tên cần áp dụng và những file cần đánh dấu để xem xét hoặc xóa." "Hãy cho tôi xem kế hoạch trước khi thực hiện thay đổi."

Claude phản hồi với một cấu trúc đề xuất gồm các thư mục: tài liệu, bảng tính, bài thuyết trình, hình ảnh và một thư mục chứa các bản sao trùng lặp. Công cụ này cũng gợi ý quy ước đặt tên theo ngày và đánh dấu bốn file có dấu hiệu trùng lặp để bạn xem xét.

Bạn kiểm tra các file bị đánh dấu trùng lặp và nhận ra có hai file thực chất là các phiên bản khác nhau mà bạn muốn giữ lại. Bạn nói với Claude: "Hãy chuyển hai file đó vào một thư mục chờ xem xét thay vì xóa chúng, rồi tiếp tục thực hiện phần còn lại của kế hoạch." Claude điều chỉnh lại và tiếp tục xử lý.

Trong lúc Claude làm việc, bạn có thể theo dõi tiến độ ở góc trên bên phải. Bạn có thể nhấn vào từng tác vụ để xem chi tiết hoặc đặt câu hỏi. Các file thực sự được di chuyển trực tiếp trên máy của bạn. Khi hoàn tất, thư mục Downloads của bạn đã được sắp xếp gọn gàng, đổi tên và dọn dẹp sạch sẽ.

Trong một cuộc trò chuyện thông thường, Claude chỉ có thể mô tả cách sắp xếp file cho bạn. Còn trong Cowork, Claude trực tiếp thực hiện điều đó.

Đó chính là vòng lặp cốt lõi của Cowork. Claude đề xuất kế hoạch và chờ bạn phê duyệt trước khi hành động. Bạn có thể điều chỉnh kế hoạch, đổi hướng tiếp cận hoặc yêu cầu Claude bỏ qua một số bước nhất định. Sau khi bạn phê duyệt, Claude sẽ thực thi trực tiếp trên hệ thống file của bạn.

Hãy bắt đầu với những tác vụ có phạm vi rõ ràng như ví dụ này, và luôn kiểm tra lại kết quả mà Claude tạo ra. Bạn đang ủy quyền phần việc thực thi, chứ không phải quyền đánh giá và quyết định.
