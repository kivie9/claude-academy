# 1.2 — Thiết lập Claude Cowork

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 1:** Làm quen với Claude Cowork
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-claude-cowork/444165
- **Bản tiếng Anh gốc:** [`02-setting-up-claude-cowork.en.md`](./02-setting-up-claude-cowork.en.md)

---

###

## Bạn sẽ học được gì

*Thời lượng ước tính: 18 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Cung cấp cho Claude một không gian làm việc: một thư mục trên máy tính trong ứng dụng desktop, hoặc một project

- Kết nối các ứng dụng nơi công việc của bạn đang diễn ra

- Nhận biết những thao tác Claude sẽ hỏi ý kiến trước khi thực hiện — và những thao tác không hỏi — để bạn có thể yên tâm giao việc

## Bắt đầu thiết lập

Bạn có thể sử dụng Cowork trong ứng dụng Claude desktop (Mac và Windows), trên web hoặc trong ứng dụng Claude trên điện thoại. Bài học này sử dụng ứng dụng desktop, vì đây là nơi Claude có thể làm việc trực tiếp với các tệp trên máy tính của bạn. Nếu bạn chưa cài đặt, hãy tải về từ [claude.com/download](https://claude.com/download), mở ứng dụng và đăng nhập; bạn sẽ cần một gói Claude trả phí. Bài viết [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) trong Trung tâm trợ giúp sẽ hướng dẫn bạn từng bước thiết lập.

## Chỉ định thư mục 
cho Claude

Nhấp vào **Work in a project or folder** trên thanh prompt và chọn một thư mục trên máy tính của bạn. Đây là lựa chọn thiết lập quan trọng nhất cho mỗi tác vụ mới, vì thư mục đó chính là nơi lưu giữ công việc. Claude sẽ đọc mọi tệp bên trong (tài liệu Word, tệp Excel, PDF, PowerPoint hay bất kỳ tệp nào có ở đó) và lưu các kết quả hoàn chỉnh trở lại đúng vị trí này.

Hãy chọn một thư mục có phạm vi gói gọn trong một dự án hoặc một luồng công việc cụ thể. Claude không cần quyền truy cập vào toàn bộ thư mục Documents của bạn, mà chỉ cần đúng thư mục chứa các tệp phục vụ cho tác vụ đó. Hãy xem ví dụ tương tác bên dưới.

Bạn sắp yêu cầu Cowork viết **bản ghi nhớ phân tích đối thủ Q3** (Q3 competitive memo). Hãy chọn thư mục mà Cowork nên làm việc trong đó.

Thêm thư mục cho Cowork

Máy tính của bạn

~ (Home)24,782Desktop1,203

Downloads3,800

Documents8,910Personal2,400

Work6,400Clients4,100

Q3 Competitive Review12mục tiêu

Nhấp vào một thư mục để xem những gì sẽ nằm trong phạm vi truy cập.

**Thư mục là nơi Cowork có quyền đọc VÀ ghi.** Nó có thể mở tệp của bạn, chỉnh sửa chúng, tạo tệp mới và sắp xếp lại thư mục. Đó là điểm khác biệt giữa thư mục làm việc và việc đính kèm tệp vào tin nhắn: Claude không chỉ đọc những gì sẵn có mà còn lưu kết quả hoàn chỉnh trở lại đúng vị trí đó.

**Chọn một thư mục thực tế có đúng ngữ cảnh.** Cowork hoạt động hiệu quả nhất khi thư mục chứa đầy đủ ngữ cảnh cho việc bạn đang làm — từ tài liệu nguồn, các văn bản liên quan cho đến biểu mẫu.

**Các tệp trên đám mây hoạt động theo cách khác.** Quyền hạn mà một connector đám mây cấp cho Claude sẽ khác nhau tùy dịch vụ. Nhiều connector — chẳng hạn như Google Drive và M365 mặc định — chỉ cho phép đọc và tìm kiếm. Một số connector khác có thể tạo mới hoặc chỉnh sửa. Để xác nhận khả năng của các connector, hãy kiểm tra mô tả của từng connector khi bạn bật nó. Thư mục làm việc là nơi Claude chỉnh sửa trực tiếp các tệp của bạn, vì vậy đó là nơi tài liệu được xây dựng và hiệu chỉnh. Khi các tệp nằm trên máy tính của bạn, hãy bắt đầu tác vụ từ ứng dụng desktop; tác vụ được khởi chạy từ web hoặc điện thoại có thể truy cập các connector của bạn nhưng không thể truy cập thư mục cục bộ.

## Thêm Connectors

Connectors là cách Claude kết nối vào những ứng dụng nơi công việc của bạn đang diễn ra — email, lịch, công cụ nhắn tin nhóm, CRM hay lưu trữ đám mây. Bạn chỉ cần thiết lập chúng một lần trong khu vực **Customize**, sau đó có thể bật/tắt các connector cần thiết cho từng tác vụ.

Những connector hầu hết mọi người thiết lập đầu tiên:

- **Email và lịch** (Outlook qua M365 hoặc Gmail) — để trích xuất ngữ cảnh từ các cuộc họp, soạn email phản hồi tiếp theo và tìm lại các chuỗi trao đổi cũ

- **Nhắn tin** (Slack hoặc Teams qua M365) — để tìm kiếm lịch sử kênh và tổng hợp những gì nhóm của bạn đã trao đổi

- **Lưu trữ đám mây** (SharePoint hoặc OneDrive qua Microsoft 365, Google Drive, Box) — để truy cập các tài liệu không nằm trên máy cục bộ của bạn

- **CRM và công cụ quản lý dự án** — Notion, HubSpot, Salesforce, Asana, Linear và các công cụ khác, tùy thuộc vào phần mềm nhóm bạn sử dụng và nơi lưu trữ dữ liệu thực tế

Khi một connector đã được bật, bạn có thể nhắc đến nó một cách tự nhiên trong các prompt của mình. Ví dụ: "Kiểm tra xem nhóm đã nói gì trên Slack về đợt ra mắt" hoặc "tìm email chăm sóc khách hàng từ quý trước" — Claude sẽ biết cần tìm ở đâu.

Hãy thử phần tương tác bên dưới để thấy sức mạnh của việc kết nối Claude với công việc của bạn.

Connectors

Thử ngay

### Bật/tắt các connector mà Cowork có thể truy cập cho tác vụ này.

Mỗi tác vụ chỉ sử dụng các connector bạn đã bật. Hãy thử bật/tắt chúng và quan sát sự thay đổi — cả về phạm vi truy cập lẫn loại công việc mà Cowork thực sự có thể làm.

Customize

Connectors cho tác vụ này

Bật tất cảTắt tất cả**0** trên 4 đang bật

Gmail

Đọc thư, soạn thư trả lời, tìm các chuỗi trao đổi cũ

Google Calendar

Xem lịch họp, tạo hoặc cập nhật sự kiện, lấy ngữ cảnh từ thư mời

Slack

Tìm kiếm kênh, tóm tắt luồng thảo luận, gửi tin nhắn

Google Drive

Tìm kiếm tài liệu, lấy dữ liệu, tóm tắt thư mục

Phạm vi Cowork có thể truy cập

0Chưa có kết nối nào.

Cowork vẫn có thể suy luận, nhưng không thể truy cập bất kỳ công cụ nào của bạn.

Hãy bật một connector để Cowork có thể lấy dữ liệu từ nguồn đó cho tác vụ này.

Ví dụ minh họa

“Soạn bản cập nhật tiến độ ngày thứ Hai từ các chuỗi thảo luận trên Slack tuần này, các cuộc họp trên lịch, những chuỗi email đang mở và tài liệu kế hoạch trên Drive.”Khi chưa có kết nối nào, Cowork vẫn có thể suy luận dựa trên những gì bạn tải lên hoặc dán vào — nhưng không thể nhìn thấy bất kỳ nguồn nào trong số này.

Phạm vi truy cập: không có

Lưu ý đối với các công cụ chưa có connector: với bảng điều khiển nội bộ, cổng thông tin nhà cung cấp hoặc ứng dụng web yêu cầu đăng nhập, **Claude in Chrome** sẽ đóng vai trò cầu nối. Đây là tiện ích mở rộng trình duyệt cho phép Claude đọc và tương tác trực tiếp với các trang web. Chúng ta sẽ tìm hiểu kỹ hơn ở Học phần 3 — hiện tại, bạn chỉ cần biết rằng "không có connector" không đồng nghĩa với việc dữ liệu nằm ngoài tầm với. (Lưu ý rằng Claude in Chrome có thể không khả dụng trên một số gói doanh nghiệp.)

## Mô hình phân quyền

Khi chọn một thư mục, bạn tự động cấp quyền cho Claude đọc và ghi trong thư mục đó. Đối với các tác vụ bên trong thư mục, Cowork có hai chế độ phân quyền. Ở chế độ mặc định — “Ask before acting” (Hỏi trước khi hành động) — Claude sẽ tạm dừng để chờ bạn xác nhận trước mỗi thao tác tác động ra bên ngoài: gửi email, đăng tin nhắn hay chia sẻ tệp. Ở chế độ “Act without asking” (Hành động không cần hỏi), Claude sẽ không tạm dừng cho các thao tác đó, vì vậy chỉ nên chuyển sang chế độ này với những công cụ và tác vụ bạn thực sự tin tưởng. Có một nguyên tắc không đổi ở cả hai chế độ: Claude luôn hỏi ý kiến trước khi xóa vĩnh viễn bất kỳ tệp nào, và lời nhắc xác nhận đó không thể bỏ qua.

Phân quyền

Bộ chọn chế độ

### Cowork sử dụng bộ chọn chế độ để phê duyệt thao tác.

Chọn cách Claude xử lý việc phê duyệt cho từng tác vụ. Một số cơ chế bảo vệ vẫn luôn được áp dụng bất kể bạn chọn chế độ nào.

Ask before acting (Hỏi trước khi hành động)

Claude sẽ tạm dừng để bạn phê duyệt từng thao tác.

Phù hợp nhất cho

Các công cụ mới, tệp chưa quen thuộc hoặc bất kỳ việc gì bạn muốn theo dõi sát sao.

Act without asking (Hành động không cần hỏi)

Claude làm việc mà không tạm dừng để chờ phê duyệt. Nhanh hơn nhưng rủi ro hơn.

Phù hợp nhất cho

Khi bạn đang trực tiếp giám sát và làm việc với các tệp và trang web đáng tin cậy.

Ở cả hai chế độ

Cowork luôn hỏi ý kiến trước khi xóa vĩnh viễn tệp. Không có ngoại lệ.

Bạn cũng kiểm soát được

- **Connectors và MCP** — những công cụ nào Claude có thể truy cập và tần suất từng công cụ yêu cầu cấp quyền.

- **Quyền truy cập web** — quản trị viên tổ chức của bạn có thể tắt tính năng tìm kiếm web và bạn có thể giới hạn những trang web mà Claude in Chrome được phép truy cập.
Hãy đánh giá mức độ tin cậy của một connector hoặc trang web trước khi mở rộng quyền truy cập vượt quá cài đặt mặc định của Claude.

Ý nghĩa của tất cả những điều này là: bạn có thể giao cho Claude một khối lượng công việc lớn mà vẫn yên tâm rằng nó sẽ không thực hiện bất kỳ hành động bất ngờ nào. Đó chính là trải nghiệm thực sự của việc "giao việc, chứ không chỉ trò chuyện" — và điều đó chỉ khả thi nhờ mô hình phân quyền đang âm thầm bảo vệ ở hậu trường.

## Thực hành ngay

Cách tốt nhất để hiểu rõ điều này là bắt tay vào làm. Hãy giao một tác vụ nhỏ trước khi chuyển sang phần tiếp theo — vừa để xác nhận thiết lập của bạn hoạt động tốt, vừa để cảm nhận cách Cowork vận hành.

**Bước 1 — Chọn một thư mục chứa công việc thực tế.** Hãy trỏ Claude vào một dự án thật: hồ sơ một khách hàng, một hạng mục bàn giao bạn đang thực hiện dở, hoặc một thư mục mà dù sao tuần này bạn cũng sẽ làm việc với nó. Nếu chưa muốn trỏ Claude trực tiếp vào thư mục đang dùng, bạn có thể sao chép nội dung sang một thư mục mới để thử. Chỉ cần đảm bảo bạn dùng tài liệu thật, không phải các tệp mẫu thử sơ sài. Cowork chỉ phát huy tối đa giá trị khi có đủ ngữ cảnh, và mục tiêu ở đây là để bạn cảm nhận rõ điều đó.

**Bước 2 — Kết nối một ứng dụng.** Hãy bắt đầu với ứng dụng lưu giữ phần lớn ngữ cảnh công việc của bạn. Với nhiều người dùng, email và lưu trữ đám mây (ví dụ: Google Drive, Box, M365) là những connector đầu tiên mang lại giá trị cao nhất.

**Bước 3 — Yêu cầu Claude tóm tắt nội dung trong thư mục.** Chẳng hạn như:

Hãy xem qua toàn bộ nội dung trong thư mục này và viết cho tôi một bản tóm tắt ngắn về những gì bạn tìm hiểu được — trong thư mục có những gì, các tài liệu liên hệ với nhau như thế nào, những phát hiện đáng chú ý hoặc bất kỳ thông tin nào khác mà bạn thấy hữu ích để chia sẻ.

[Mở trong Cowork](https://claude.ai/new?surface=cowork&q=Take%20a%20look%20at%20everything%20in%20this%20folder%20and%20write%20me%20a%20brief%20on%20what%20you%27ve%20learned%20%E2%80%94%20what%27s%20in%20the%20folder%2C%20how%20the%20documents%20relate%20to%20one%20another%2C%20any%20surprising%20insights%2C%20or%20other%20information%20you%20think%20would%20be%20pertinent%20to%20share.)

**Bước 4 — Đọc bản tóm tắt và đối chiếu với kiến thức của chính bạn.** Claude đã phát hiện ra điều gì mà bạn có thể đã bỏ sót? Nó đã bỏ sót hoặc hiểu sai điều gì? Điều gì khiến bạn bất ngờ?

## Tiếp theo là gì

Trong bài học tiếp theo, bạn sẽ học cách nhận diện những đầu việc hằng ngày phù hợp nhất với Cowork — những khuôn mẫu cần tìm và cách đối chiếu quy trình làm việc của bạn với chúng. Đến cuối bài, bạn sẽ chọn được một tác vụ cụ thể và sẵn sàng để giao phó.
