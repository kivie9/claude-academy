# 3.1 — Kết nối các công cụ của bạn

- **Khóa học:** Claude 101 · **Chương 3:** Mở rộng khả năng của Claude
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/connecting-your-tools
- **Bản tiếng Anh gốc:** [`01-connecting-your-tools.en.md`](./01-connecting-your-tools.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Claude Cowork giờ đây chỉ gọi là Claude. Những gì bạn học ở đây vẫn hoạt động bình thường — bạn chỉ cần yêu cầu Claude.

## Bạn sẽ học được gì

*Thời lượng ước tính: 16 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Giải thích Connectors là gì và vì sao chúng quan trọng đối với công việc của bạn với Claude

- Điều hướng trong danh mục Connectors và thiết lập kết nối đầu tiên của bạn

- Sử dụng hiệu quả các công cụ đã kết nối trong các cuộc trò chuyện với Claude

## Connectors là gì?

## Những điểm chính cần nhớ

- **Connectors biến Claude từ một trợ lý thành một cộng tác viên am hiểu công việc** bằng cách cấp cho Claude quyền truy cập vào chính những công cụ, dữ liệu và ngữ cảnh mà bạn sử dụng hằng ngày. Thay vì phải bắt đầu lại từ đầu ở mỗi cuộc trò chuyện, Claude có thể làm việc trực tiếp với thông tin thực tế của bạn.

- **Connectors cho phép Claude đọc thông tin và thực hiện hành động thay cho bạn.** Tùy vào connector và các quyền bạn cấp, Claude có thể tìm kiếm tệp, truy xuất tài liệu, phân tích dữ liệu, tạo nội dung mới, cập nhật bản ghi và thực thi tác vụ trên các ứng dụng đã kết nối — tất cả ngay trong cuộc trò chuyện của bạn.

- **Model Context Protocol (MCP) là nền tảng vận hành của Connectors.** Hãy hình dung MCP giống như cổng USB-C dành cho AI — một tiêu chuẩn chung cho phép Claude kết nối với nhiều ứng dụng khác nhau thông qua một giao diện thống nhất duy nhất. Nhờ tiêu chuẩn mở này, nhà phát triển có thể xây dựng connector cho bất kỳ công cụ nào và chúng sẽ hoạt động trơn tru với Claude.

- **Có hai loại connector: web connector (trên nền web) và desktop extension (tiện ích mở rộng trên máy tính).** Web connector liên kết Claude với các dịch vụ đám mây như Google Drive, Notion, Slack và Asana. Desktop extension chạy cục bộ trên máy tính của bạn thông qua ứng dụng Claude Desktop, giúp Claude truy cập vào các tệp cục bộ và ứng dụng gốc.

## Tìm kiếm và kết nối công cụ

Dưới đây là một yêu cầu mà Claude đã có thể xử lý sẵn — mọi thông tin cần thiết đều nằm trong những gì bạn đã nhập. Chưa có công cụ nào khác được kết nối. **Hãy bật một nguồn dữ liệu và quan sát yêu cầu mở rộng:** mỗi kết nối sẽ cho phép bạn yêu cầu thêm thông tin nằm ngoài tin nhắn của mình.

[Nội dung nhúng: Kết nối một nguồn, yêu cầu nhiều hơn — bài tập tương tác](https://academy.claude.com/embed/courses/claude-101/ConnectorReachBuilder?lesson=connecting-your-tools&props=%7B%22title%22%3A%22Connect%20a%20source%2C%20ask%20for%20more%20%E2%80%94%20interactive%20exercise%22%7D)

Anthropic duy trì một danh mục các connector được đề xuất tại claude.ai/directory. Danh mục này được chia thành hai tab:

- **Web:** Các dịch vụ và ứng dụng đám mây (Gmail, Notion, Slack, Asana, Linear, Stripe và nhiều dịch vụ khác)

- **Desktop extensions:** Các công cụ cục bộ chạy trên máy tính của bạn thông qua ứng dụng Claude Desktop

Danh mục này liệt kê theo connector chứ không theo từng ứng dụng riêng lẻ, vì vậy một mục có thể bao gồm nhiều công cụ liên quan. Chẳng hạn, connector Atlassian Rovo kết nối tới cả Jira và Confluence, nên bạn hãy tìm Atlassian thay vì tìm tên riêng của từng ứng dụng. Nếu công cụ bạn cần chưa có mục riêng, bạn có thể thêm nó dưới dạng custom connector (connector tùy chỉnh).

Để duyệt các connector hiện có, bạn cũng có thể nhấp vào nút **+** ở góc dưới bên trái cửa sổ trò chuyện, sau đó chọn **Connectors**.

### Thiết lập web connector

Dưới đây là cách kết nối một dịch vụ đám mây:

- **Tìm connector:** Truy cập claude.ai/directory, hoặc nhấp **+** > **Connectors** trong bất kỳ cuộc trò chuyện nào

- **Nhấp Connect:** Chọn connector bạn muốn thêm

- **Xác thực:** Bạn sẽ được chuyển hướng đến trang đăng nhập của dịch vụ đó. Hãy đăng nhập bằng thông tin tài khoản hiện có của bạn

- **Cấp quyền:** Xem xét các quyền cụ thể mà Claude đang yêu cầu, sau đó xác nhận cấp quyền truy cập

- **Kiểm tra kết nối:** Quay lại Claude và thử một yêu cầu đơn giản, chẳng hạn như "Bạn có thể truy cập vào [tên công cụ] của tôi không?"

Sau khi kết nối, Claude có thể tìm kiếm, đọc và trong một số trường hợp thực hiện thao tác ngay trong dịch vụ đó — tùy thuộc vào các quyền bạn đã cấp.

### Desktop extensions

Desktop extensions yêu cầu sử dụng ứng dụng Claude Desktop thay vì giao diện web. Các tiện ích mở rộng này cho phép Claude tương tác với ứng dụng cục bộ, hệ thống tệp và các tính năng gốc trên macOS hoặc Windows.

Một số desktop extension tiêu biểu bao gồm:

- Truy cập tệp cục bộ để đọc và sắp xếp tài liệu

- Điều khiển trình duyệt cho các tác vụ web tự động

- Tích hợp ứng dụng gốc (như Figma cho công việc thiết kế)

Để cài đặt một desktop extension:

- Tải xuống và cài đặt [ứng dụng Claude Desktop](https://claude.ai/download)

- Mở ứng dụng và đi tới Settings > Extensions

- Duyệt các tiện ích mở rộng hiện có và nhấp Install

- Làm theo bất kỳ bước thiết lập bổ sung nào dành riêng cho tiện ích mở rộng đó

## Sử dụng Connectors trong công việc

Sau khi bạn đã kết nối các công cụ của mình, Claude sẽ cân nhắc sử dụng chúng khi phản hồi yêu cầu của bạn. Dưới đây là một số cách thực tế để dùng các công cụ đã kết nối:

**Quản lý dự án (Asana, Linear, Jira)**

- “Những công việc ưu tiên cao nhất của tôi đến hạn trong tuần này là gì?”[Mở trong Claude](https://claude.ai/new?q=What%20are%20my%20highest%20priority%20tasks%20due%20this%20week%3F)

- “Tạo một tác vụ mới để xem xét đề xuất ngân sách Q4”[Mở trong Claude](https://claude.ai/new?q=Create%20a%20new%20task%20for%20reviewing%20the%20Q4%20budget%20proposal)

- “Tóm tắt trạng thái dự án ra mắt sản phẩm của chúng ta”[Mở trong Claude](https://claude.ai/new?q=Summarize%20the%20status%20of%20our%20product%20launch%20project)

**Giao tiếp (Slack, Gmail)**

- “Tìm chuỗi email mà chúng ta đã thảo luận về hợp đồng với nhà cung cấp”[Mở trong Claude](https://claude.ai/new?q=Find%20the%20email%20thread%20where%20we%20discussed%20the%20vendor%20contract)

- “Soạn bản nháp phản hồi cho tin nhắn mới nhất trong kênh #marketing”[Mở trong Claude](https://claude.ai/new?q=Draft%20a%20reply%20to%20the%20latest%20message%20in%20the%20%23marketing%20channel)

- “Nhóm đã quyết định thế nào về mốc thời gian trong cuộc thảo luận hôm qua?”[Mở trong Claude](https://claude.ai/new?q=What%20did%20the%20team%20decide%20about%20the%20timeline%20in%20yesterday%27s%20discussion%3F)

**Tài liệu (Notion, Google Drive, Confluence)**

- “Tìm trong tài liệu của chúng ta hướng dẫn về giọng văn thương hiệu”[Mở trong Claude](https://claude.ai/new?q=Search%20our%20documentation%20for%20our%20brand%20voice%20guidelines)

- “Tóm tắt ghi chú cuộc họp từ buổi đánh giá sản phẩm tuần trước”[Mở trong Claude](https://claude.ai/new?q=Summarize%20the%20meeting%20notes%20from%20last%20week%27s%20product%20review)

- “Tài liệu hướng dẫn phong cách (style guide) của chúng ta quy định thế nào về việc dùng dạng viết rút gọn (contractions)?”[Mở trong Claude](https://claude.ai/new?q=What%20does%20our%20style%20guide%20say%20about%20using%20contractions%3F)

**Công cụ kinh doanh (Stripe, PayPal, HubSpot)**

- “Hiển thị cho tôi xu hướng doanh thu trong quý vừa qua”[Mở trong Claude](https://claude.ai/new?q=Show%20me%20revenue%20trends%20for%20the%20past%20quarter)

- “Trạng thái của cơ hội bán hàng với Acme Corp hiện ra sao?”[Mở trong Claude](https://claude.ai/new?q=What%27s%20the%20status%20of%20the%20Acme%20Corp%20opportunity%3F)

- “Liệt kê các giao dịch gần đây trên $1,000”[Mở trong Claude](https://claude.ai/new?q=List%20recent%20transactions%20over%20%241%2C000)

## Bảo mật và quyền truy cập

Khi kết nối Claude với các dịch vụ bên ngoài, bạn đang cấp cho Claude quyền đọc — và đôi khi là chỉnh sửa — dữ liệu trong các dịch vụ đó. Dưới đây là một số điểm quan trọng cần lưu ý:

- **Quyền truy cập theo phạm vi:** Các quyền được giới hạn đúng theo những gì connector cần, và bạn có thể bật hoặc tắt từng quyền riêng lẻ trong menu của mỗi ứng dụng.

- **Claude chỉ thấy những gì bạn thấy:** Claude chỉ có thể truy cập vào dữ liệu mà *bạn* có quyền truy cập. Việc kết nối email công việc của bạn không giúp Claude truy cập được vào hộp thư của CEO — mà chỉ vào hộp thư của riêng bạn.

- **Có thể thu hồi bất cứ lúc nào:** Bạn có thể ngắt kết nối một dịch vụ thông qua phần cài đặt của Claude hoặc trong phần cài đặt bảo mật của dịch vụ bên thứ ba. Tương tự như với Skills, bạn cũng có thể tìm hoặc tự xây dựng các custom connector. Hãy giữ mức độ thận trọng tương tự — chỉ cài đặt các connector từ những nguồn đáng tin cậy.

## Suy ngẫm sau bài học

Trước khi chuyển sang phần tiếp theo, hãy cân nhắc:

- Trong số các công cụ bạn dùng hằng ngày, công cụ nào sẽ mang lại nhiều giá trị nhất khi kết nối với Claude?

- Những tác vụ nào hiện đang buộc bạn phải sao chép và dán thông tin thủ công mà Connectors có thể tự động xử lý?

- Có quy trình làm việc nào mà việc kết hợp dữ liệu từ nhiều nguồn đã kết nối sẽ giúp bạn tiết kiệm đáng kể thời gian không?

## Tiếp theo

Trong bài học tiếp theo, bạn sẽ tìm hiểu về Enterprise Search — một tính năng chuyên biệt dành cho người dùng Claude for Work, giúp kết nối Claude với các nguồn tri thức của tổ chức cùng các prompt tùy chỉnh được tối ưu hóa cho ngữ cảnh công ty bạn.

Để biết thêm thông tin về Connectors và Model Context Protocol, hãy truy cập [Trung tâm Trợ giúp Anthropic](https://support.claude.com/en/articles/11176164-pre-built-web-connectors-using-remote-mcp) hoặc khám phá danh mục connector tại claude.ai/directory.
