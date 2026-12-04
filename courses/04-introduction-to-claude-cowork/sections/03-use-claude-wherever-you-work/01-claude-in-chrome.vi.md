# 3.1 — Claude in Chrome

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 3:** Sử dụng Claude ở mọi nơi bạn làm việc
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-cowork/claude-in-chrome
- **Bản tiếng Anh gốc:** [`01-claude-in-chrome.en.md`](./01-claude-in-chrome.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Claude Cowork giờ đây chỉ gọi là Claude. Những gì bạn học ở đây vẫn áp dụng được bình thường — chỉ cần yêu cầu Claude thực hiện.

## Bạn sẽ học được gì

*Thời gian ước tính: 11 phút*

Sau bài học này, bạn sẽ có thể:

- Nhận diện các loại công việc mà Claude in Chrome có thể mở khóa

- Sử dụng Chrome kết hợp với Cowork trong một công việc thực tế

## Xem cách hoạt động

Video minh họa cách Claude có thể làm việc trên Chrome để đọc, nhấp chuột và điều hướng\ncác trang web cùng với bạn.

## Điểm chính cần nhớ

- **Claude in Chrome là cầu nối cho các công cụ không có connector.** Với mọi thứ nằm trên trình duyệt, Claude đều có thể đọc và thao tác trực tiếp trên các trang đó.

- **Claude in Chrome và Cowork phối hợp cùng nhau.** Claude có thể thu thập thông tin và thực hiện thao tác trên trình duyệt, sau đó mang kết quả về Cowork để tạo sản phẩm đầu ra hoàn chỉnh. Một cuộc hội thoại duy nhất, hoạt động xuyên suốt cả hai bề mặt.

- **Bạn luôn nắm quyền kiểm soát.** Theo mặc định, Claude in Chrome sẽ hỏi ý kiến trước các hành động nhạy cảm, và bạn có thể phê duyệt hoặc từ chối từng hành động.

## Tính năng này mở khóa những gì

Một vài ví dụ thiết thực trong công việc hằng ngày:

- **Dashboard nội bộ.** Giao diện Tableau của đội ngũ tài chính, dashboard Looker của bộ phận vận hành kinh doanh, hay công cụ BI chứa chỉ số bạn kiểm tra mỗi sáng thứ Hai. Claude có thể trích xuất số liệu, tải xuống máy tính của bạn và sử dụng ngữ cảnh đó cho các tác vụ trong Cowork.

- **Cổng thông tin nhà cung cấp và hệ thống khách hàng.** Cổng mua sắm không có API. Hệ thống CRM nằm sau đăng nhập một lần (SSO). Công cụ hỗ trợ khách hàng nơi mọi ticket đều phải được phân loại. Claude có thể điều hướng qua cổng thông tin, lấy dữ liệu bạn cần và xử lý theo đúng cách bạn thường làm.

- **Ứng dụng web yêu cầu đăng nhập.** Bất cứ thứ gì có giao diện trình duyệt — kể cả các công cụ nội bộ do đội ngũ của bạn tự xây dựng — đều có thể tự động hóa theo chỉ dẫn. *"Mở hệ thống mua sắm, tìm tất cả đơn đặt hàng (PO) từ mười nhà cung cấp hàng đầu trong quý 3, rồi trích xuất từng dòng chi tiết vào bảng tính."*

- **Nghiên cứu trên web để tạo thành sản phẩm hoàn chỉnh.** Mở mười tab, tổng hợp nội dung từ từng trang và chuyển hóa thành bản tóm tắt — không cần sao chép thủ công.

Điểm chung là: bất cứ khi nào bạn tự nhủ *"Mình rất muốn đưa ngữ cảnh này cho Claude, nhưng nó lại nằm trên web"*, thì Claude in Chrome chính là câu trả lời.

## Sử dụng cùng Cowork

Một ví dụ thực tế: dashboard theo dõi tình trạng khách hàng (customer health) của đội ngũ bạn nằm sau màn hình đăng nhập và không có connector. Bạn cần một bản tóm tắt dài một trang về tất cả các tài khoản đang hiển thị mức vàng hoặc đỏ trước thứ Sáu.

Trong Cowork, bạn chỉ cần yêu cầu:

Mở dashboard tình trạng khách hàng trên Chrome, lấy tất cả tài khoản đang ở mức vàng hoặc đỏ, và với mỗi tài khoản, hãy tổng hợp hoạt động trong 30 ngày qua từ thư mục của khách hàng trên Drive cùng các chuỗi tin nhắn gần đây trong kênh #customer-success trên Slack. Tạo giúp tôi một bản tóm tắt dài một trang để xem lại trước cuộc họp ngày thứ Sáu.

[Mở trong Cowork](https://claude.ai/new?surface=cowork&q=Open%20the%20customer%20health%20dashboard%20in%20Chrome%2C%20pull%20every%20account%20showing%20yellow%20or%20red%2C%20and%20for%20each%20one%2C%20pull%20the%20past%2030%20days%20of%20activity%20from%20the%20customer%27s%20folder%20in%20Drive%20and%20recent%20threads%20in%20%23customer-success%20in%20Slack.%20Build%20a%20one-page%20summary%20I%20can%20review%20before%20my%20Friday%20call.)

Prompt trong Cowork

“Lấy các tài khoản màu vàng và đỏ từ dashboard tình trạng khách hàng trong 30 ngày qua, sau đó tạo bản tóm tắt một trang kèm ba tài khoản có rủi ro cao nhất.”

Claude (MCP)

Tình trạng khách hàng — Dashboard×

app.internal/customer-health

Tình trạng khách hàng

Tất cả trạng thái

90 ngày qua

Xuất dữ liệu

Tài khoản

ARR

Trạng thái

Hoạt động gần nhất

Northwind

$1.4M

Xanh

2 giờ trước

Acme

$980K

Xanh

Hôm qua

Globex

$640K

Vàng

5 ngày trước

Initech

$420K

Đỏ

12 ngày trước

Hooli

$1.1M

Xanh

3 giờ trước

Massive Dynamic

$830K

Vàng

8 ngày trước

Soylent

$310K

Xanh

Hôm qua

Claude

Claude chuyển các bước thao tác trên trình duyệt cho Claude in Chrome xử lý, nhận lại dữ liệu, kéo thêm ngữ cảnh bổ trợ từ Drive và Slack, rồi tạo bản tóm tắt ngay trong thư mục của bạn. Một lần giao việc, kết nối ba nguồn ngữ cảnh.

## Một vài lưu ý quan trọng

- **Bạn cần đăng nhập sẵn.** Claude không thể tự đăng nhập vào công cụ thay bạn. Nếu dashboard yêu cầu xác thực, bạn chỉ cần đăng nhập một lần trên trình duyệt; Claude sẽ làm việc ngay trong phiên bạn đã xác thực.

- **Cân nhắc kỹ những gì bạn cho phép Claude truy cập trên web.** Giống như với connector, Claude nhìn thấy những gì bạn thấy — nhưng trên web mở, điều đó bao gồm mọi thứ bạn có quyền truy cập. Với các trang nhạy cảm, hãy giới hạn phạm vi hành động của Claude và xem xét kỹ các thao tác trước khi phê duyệt.

Để xem hướng dẫn thiết lập mới nhất, hãy tham khảo [Bắt đầu với Claude in Chrome](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome).

## Thử ngay

Hãy chọn một tác vụ trong danh sách công việc của bạn đang nằm trên một công cụ chạy trình duyệt chưa có connector. Giao việc đó cho Cowork và để Claude thao tác trên Chrome, tương tự như ví dụ dashboard ở trên.

## Tiếp theo là gì

Ở bài học tiếp theo, bạn sẽ thấy Claude xuất hiện ngay bên trong các ứng dụng M365 nơi phần lớn công việc thực sự diễn ra — Word, Excel, PowerPoint và Outlook.

---

## Phụ đề / Lời giảng Video

Claude for Chrome mang sức mạnh của Sonnet 4.5 — model tiên tiến nhất của chúng tôi cho tác vụ computer use (điều khiển máy tính) — trực tiếp lên trình duyệt của bạn. Trong ví dụ này, Claude đang hỗ trợ việc sửa sang nhà cửa. Nó sẽ sắp xếp lại ngân sách sửa nhà của bạn, vốn đang nằm rải rác giữa một tài liệu lập kế hoạch và nhiều chuỗi email trao đổi với nhà thầu.

Ngay khi nhận được prompt, Claude bắt tay vào thu thập đúng ngữ cảnh cần thiết. Trong trường hợp này là tìm kiếm toàn bộ email và hóa đơn liên quan mà bạn đã yêu cầu. Claude sử dụng thông tin thu được để làm việc trực tiếp trên bảng tính, lần tìm các con số còn thiếu và cập nhật ngân sách theo thời gian thực. Cuối cùng, Claude giúp bạn dễ dàng chia sẻ kế hoạch với bạn đời bằng cách soạn sẵn một email. Nhưng đừng lo, bạn vẫn là người kiểm soát và chỉnh sửa lần cuối trước khi gửi email đó đi.

Chúng tôi đã thực hiện nhiều biện pháp để xây dựng sản phẩm này với sự an toàn và bảo mật làm cốt lõi. Ví dụ, bạn kiểm soát các hành động Claude có thể thực hiện thông qua cơ chế phân quyền chi tiết. Chúng tôi cũng triển khai lớp bảo vệ chống lại các cuộc tấn công prompt injection và bổ sung giới hạn về những trang web Claude được phép sử dụng. Đồng thời, Claude luôn hỏi ý kiến trước khi thực hiện các hành động nhạy cảm như mua sắm. Hãy mang Claude lên trình duyệt của bạn ngay hôm nay.
