# 3.2 — Claude cho Microsoft 365

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 3:** Sử dụng Claude ở mọi nơi bạn làm việc
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-claude-cowork/485948
- **Bản tiếng Anh gốc:** [`02-claude-for-microsoft-365.en.md`](./02-claude-for-microsoft-365.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 5 phút*

Sau bài học này, bạn sẽ có thể:

- Nhận biết những gì Claude làm được bên trong Word, Excel, PowerPoint và Outlook

- Luân chuyển công việc giữa các ứng dụng chỉ trong một cuộc trò chuyện với Claude

- Quyết định khi nào nên thực hiện công việc trong Cowork và khi nào nên làm trực tiếp trong tài liệu

## Cộng tác cùng Claude trên các ứng dụng Microsoft 365

## Điểm chính cần nhớ

- **Claude hiện diện ngay bên trong tài liệu.** Claude xuất hiện dưới dạng add-in trong Word, Excel, PowerPoint và Outlook, thao tác trực tiếp trên các tệp và không gian làm việc bạn đang mở.

- **Một cuộc trò chuyện có thể mang theo ngữ cảnh xuyên suốt các ứng dụng.** Xây dựng bản phân tích trong Excel rồi chuyển sang PowerPoint để tạo slide. Dùng bản ghi nhớ (memo) trong Word làm nguồn để soạn email phản hồi trong Outlook.

- **Claude trong Cowork và Claude trong M365 là hai công cụ khác nhau cho những thời điểm khác nhau.** Claude trong Cowork giúp xây dựng sản phẩm hoàn chỉnh từ nhiều nguồn dữ liệu. Trong khi đó, Claude trong M365 dùng để tinh chỉnh, gỡ lỗi và hoàn thiện tệp bạn đang làm việc — đồng thời mang ngữ cảnh từ tệp đó sang các tài liệu khác bạn đang xây dựng.

## Claude làm được gì trong từng ứng dụng

**Excel.** Phân tích dữ liệu, viết công thức, gỡ lỗi #REF! và tham chiếu vòng (circular reference), chạy kiểm thử kịch bản mà không làm hỏng mô hình, tạo trang tính từ mẫu có sẵn, và trích dẫn ngược lại từng ô cụ thể. Thao tác đắt giá nhất: *"Lấy số liệu thực tế từ trang tính Q3, so sánh với phần giải trình biến động quý 3 ở cột F ngay bên cạnh từng hạng mục."*

**PowerPoint.** Đọc slide master, phông chữ và bảng màu của bạn, sau đó tạo các slide đồng bộ theo thiết kế đó. Tạo biểu đồ gốc có thể chỉnh sửa trực tiếp (chứ không phải ảnh dán vào). Thao tác trên bất kỳ slide nào bạn đang chọn. Thao tác đắt giá nhất: *"Lấy phần phân tích tôi vừa làm trong Excel và chuyển thành bộ tài liệu trình chiếu gồm ba slide cho buổi đánh giá QBR, sử dụng mẫu slide của công ty."*

**Word.** Soạn thảo, chỉnh sửa và định dạng lại trực tiếp trên văn bản. Làm việc với bình luận (comments) và chế độ theo dõi thay đổi (tracked changes). Lấy ngữ cảnh từ các nguồn đã kết nối để làm cơ sở cho bản nháp. Thao tác đắt giá nhất: *"Soạn phần tóm tắt điều hành dựa trên nội dung chính của bản ghi nhớ này và dữ liệu nguồn được tham chiếu ở phần phụ lục."*

**Outlook.** Phân loại thư đến dựa trên ngữ cảnh từ phần công việc còn lại của bạn. Soạn thư phản hồi bám sát các chuỗi email trước đó, lịch trình và các quyết định gần đây.

## Luân chuyển công việc giữa các ứng dụng trong một cuộc trò chuyện

Khả năng luân chuyển xuyên ứng dụng là điểm khiến việc kết hợp M365 và Claude trở nên khác biệt hẳn so với làm việc trong từng ứng dụng riêng lẻ. Bạn không chỉ làm việc *trên* một tài liệu — bạn đang mang toàn bộ ngữ cảnh của nó sang tài liệu tiếp theo.

- **Outlook → Word.** Một bản yêu cầu từ khách hàng (client brief) gửi đến hộp thư của bạn. *"Mở bản brief này trong Word và bắt đầu soạn bản ghi nhớ từ mẫu của công ty."* Word khởi chạy với tệp đính kèm được mở sẵn và chuỗi email đã được tải ở thanh bên. Claude đã nắm rõ những gì người gửi yêu cầu.

- **Word → Excel.** Đang viết dở bản ghi nhớ, bạn cần số liệu làm căn cứ cho nội dung đó. *"Xây dựng mô hình ước tính quy mô thị trường cho phương án 2."* Excel mở ra, lấy các giả định từ bản brief mà Claude vừa đọc trong Word, rồi dựng nên một mô hình nhiều trang tính với các công thức bạn có thể kiểm tra trực tiếp.

- **Excel → PowerPoint.** *"Chuyển phần này thành bộ slide báo cáo ban chỉ đạo theo mẫu của khách hàng."* Bộ slide được tạo theo đúng slide master của bạn, đi kèm biểu đồ gốc có thể chỉnh sửa cùng các số liệu đã cập nhật từ Excel.

- **Quay lại Outlook.** *"Tìm một khung giờ trống 30 phút cho cả nhóm trước thứ Năm."* Thư mời họp được soạn sẵn với đầy đủ người tham dự và chỉ chờ bạn bấm Gửi.

## Khi nào nên dùng M365 thay vì Cowork

Một nguyên tắc hữu ích:

- **Hãy chọn Cowork** khi công việc cần tổng hợp từ nhiều nguồn để tạo ra một sản phẩm hoàn chỉnh — chẳng hạn xây dựng bản tóm tắt từ hai mươi tệp nguồn, tổng hợp báo cáo từ CRM và ba kênh Slack, hoặc chạy một quy trình làm việc theo lịch trình.

- **Hãy chọn Claude trong M365** khi bạn thao tác trực tiếp trên chính các tệp Office — chỉnh sửa tại chỗ và chuyển tiếp ngữ cảnh từ ứng dụng này sang ứng dụng khác.

Phần lớn công việc thực tế đều kết hợp cả hai. Claude dựng bản nháp đầu tiên cho bộ slide; bạn mở nó trong PowerPoint và tinh chỉnh cùng Claude ngay trên slide. Claude đưa dữ liệu vào mô hình; bạn mở tệp trong Excel và yêu cầu Claude kiểm tra giá trị bất thường vừa phát hiện. Hai bề mặt làm việc bàn giao cho nhau rất mượt mà — và dù ở đâu thì bạn vẫn đang làm việc trên cùng một tệp.

## Thử ngay bây giờ

Trước tiên, hãy cài đặt add-in Claude cho ứng dụng Microsoft 365 bạn dùng nhiều nhất — xem [Làm việc trên Excel, PowerPoint và Word](https://support.claude.com/en/articles/13892150-work-across-excel-powerpoint-and-word) để biết cách thiết lập và các gói hỗ trợ. Claude for Outlook là một bản beta riêng có mục cài đặt độc lập — xem [Claude for Outlook](https://support.claude.com/en/articles/14855664-use-claude-for-outlook). Nếu add-in do đội ngũ IT của công ty quản lý, hãy liên hệ họ để được hỗ trợ.

Hãy mở một ứng dụng M365 bất kỳ cùng một tài liệu thực tế bạn đang làm trong tuần này. Thử một thao tác với Claude ngay bên trong ứng dụng — trau chuốt một đoạn văn, gỡ lỗi một công thức, hoặc tạo một slide từ một đoạn nội dung trong tệp Word. Ngay lần đầu tiên chứng kiến Claude thao tác trực tiếp trên tài liệu trước mắt mình, bạn sẽ cảm nhận rõ sự khác biệt so với kiểu trò chuyện rồi sao chép-dán.

## Tiếp theo là gì

Vậy là bạn đã thấy Cowork ở mọi nơi mà nó hiện diện — trên máy tính, trình duyệt và ngay trong chính các tài liệu. Học phần 4 sẽ chuyển sang những khía cạnh quan trọng khi bạn bắt đầu giao việc thực tế cho Cowork: làm việc an toàn, đảm bảo những gì bạn xây dựng vận hành đúng như mong muốn và chia sẻ chúng với đội ngũ của mình.
