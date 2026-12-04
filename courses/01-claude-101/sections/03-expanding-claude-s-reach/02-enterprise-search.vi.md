# 3.2 — Tìm kiếm doanh nghiệp (Enterprise Search)

- **Khóa học:** Claude 101 · **Chương 3:** Mở rộng khả năng của Claude
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/enterprise-search
- **Bản tiếng Anh gốc:** [`02-enterprise-search.en.md`](./02-enterprise-search.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Gói hỗ trợ
> Enterprise Search khả dụng trên các gói Team và Enterprise, và cần được Owner thiết lập trước khi các thành viên có thể sử dụng. Nếu bạn đang dùng gói Free, Pro, Max hoặc Ultra, bạn có thể bỏ qua bài học này.

## Bạn sẽ học được gì

*Thời lượng ước tính: 17 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Giải thích được Enterprise Search là gì và các loại câu hỏi mà tính năng này có thể trả lời

- Hiểu cách quy trình thiết lập hoạt động cho cả quản trị viên (admin) và người dùng

- Nhận biết cách cơ chế bảo mật và phân quyền bảo vệ dữ liệu của tổ chức

Gói hỗ trợ

Enterprise Search khả dụng trên các gói Team và Enterprise và phải được quản trị viên workspace (không gian làm việc) bật. Nếu bạn đang dùng gói Free, Pro hoặc Max, bạn có thể bỏ qua bài học này.

## Enterprise Search là gì?

Enterprise Search bổ sung tùy chọn chuyên biệt "Ask {Your Org Name}" vào thanh bên (sidebar). Tính năng này được thiết kế riêng để tìm kiếm và tổng hợp tri thức nằm rải rác trong các công cụ và nguồn dữ liệu của công ty bạn. Hãy hình dung Enterprise Search như một project dựng sẵn cho toàn bộ tổ chức — cơ sở tri thức của công ty đã được nạp sẵn, nên bạn có thể bắt đầu ngay để nhận câu trả lời phù hợp với ngữ cảnh cho các thắc mắc của mình.

Khác với các cuộc trò chuyện thông thường có bật Connectors, Enterprise Search được thiết kế chuyên biệt cho việc thu thập thông tin, sử dụng các chỉ dẫn tùy chỉnh (custom instructions) do đội ngũ Anthropic cấu hình sẵn.

## Bạn có thể hỏi những gì?

Enterprise Search đặc biệt hữu ích đối với những câu hỏi liên quan đến nhiều nguồn dữ liệu hoặc đòi hỏi tổng hợp thông tin từ khắp tổ chức của bạn. Dưới đây là một số trường hợp sử dụng phổ biến:

**Nắm bắt nhanh tình hình công việc**

- “Hôm qua có chuyện gì xảy ra khi tôi nghỉ?”[Mở trong Claude](https://claude.ai/new?q=What%20happened%20yesterday%20while%20I%20was%20out%3F)

- “Tóm tắt các cập nhật quan trọng trong toàn công ty từ tuần trước”[Mở trong Claude](https://claude.ai/new?q=Summarize%20key%20updates%20across%20the%20business%20from%20the%20last%20week)

- “Dự án Platform hiện đang gặp những trở ngại (blocker) nào?”[Mở trong Claude](https://claude.ai/new?q=What%20are%20the%20current%20blockers%20on%20the%20Platform%20project%3F)

**Câu hỏi về chính sách và quy trình**

- “Chính sách làm việc từ xa của công ty chúng ta là gì?”[Mở trong Claude](https://claude.ai/new?q=What%20is%20our%20company%27s%20remote%20work%20policy%3F)

- “Tôi nộp báo cáo chi phí bằng cách nào?”[Mở trong Claude](https://claude.ai/new?q=How%20do%20I%20submit%20an%20expense%20report%3F)

- “Quy trình xin nghỉ phép như thế nào?”[Mở trong Claude](https://claude.ai/new?q=What%27s%20the%20process%20for%20requesting%20time%20off%3F)

**Nghiên cứu và phân tích**

- “Những lý do chính khiến khách hàng chọn đối thủ cạnh tranh là gì?”[Mở trong Claude](https://claude.ai/new?q=What%20are%20the%20main%20reasons%20customers%20cite%20for%20choosing%20competitors%3F)

- “Tóm tắt các cuộc thảo luận về lộ trình sản phẩm quý 4”[Mở trong Claude](https://claude.ai/new?q=Summarize%20discussions%20about%20the%20Q4%20product%20roadmap)

- “Tìm thông tin về quy trình onboarding (hướng dẫn ban đầu) cho khách hàng của chúng ta”[Mở trong Claude](https://claude.ai/new?q=Find%20information%20about%20our%20customer%20onboarding%20process)

**Onboarding nhân sự mới**

- “Hệ thống xác thực của chúng ta hoạt động như thế nào?”[Mở trong Claude](https://claude.ai/new?q=How%20does%20our%20authentication%20system%20work%3F)

- “Tôi nên trao đổi với ai để tìm hiểu về hệ thống thanh toán (billing)?”[Mở trong Claude](https://claude.ai/new?q=Who%20should%20I%20talk%20to%20about%20learning%20the%20billing%20system%3F)

- “Đội ngũ kỹ thuật dùng những công cụ nào để triển khai (deployment)?”[Mở trong Claude](https://claude.ai/new?q=What%20tools%20does%20the%20engineering%20team%20use%20for%20deployment%3F)

**Theo dõi hiệu suất và tiến độ dự án**

- “Tìm các cuộc thảo luận và tài liệu liên quan đến chiến dịch marketing”[Mở trong Claude](https://claude.ai/new?q=Find%20discussions%20and%20documents%20related%20to%20the%20marketing%20campaign)

- “Những quyết định quan trọng từ các cuộc họp ban lãnh đạo tuần trước là gì?”[Mở trong Claude](https://claude.ai/new?q=What%20were%20the%20key%20decisions%20from%20last%20week%27s%20leadership%20meetings%3F)

- “Tóm tắt đóng góp của nhóm cho sáng kiến Hạ tầng (Infrastructure)”[Mở trong Claude](https://claude.ai/new?q=Summarize%20team%20contributions%20to%20the%20Infrastructure%20initiative)

Khi bạn đặt câu hỏi, Claude sẽ tìm kiếm trên tất cả các công cụ đã kết nối — chẳng hạn như tài liệu SharePoint, cuộc hội thoại Slack, chuỗi email Gmail và tệp Google Drive — rồi tổng hợp thông tin thành một câu trả lời thống nhất. Ngoài ra, Claude luôn trích dẫn nguồn để bạn có thể xem đầy đủ ngữ cảnh.

## Thiết lập Enterprise Search

Enterprise Search yêu cầu **quy trình thiết lập gồm hai bước**: đầu tiên quản trị viên cấu hình tính năng này cho tổ chức, sau đó từng người dùng tự xác thực bằng tài khoản cá nhân của mình.

### Dành cho quản trị viên (Owners)

Project Enterprise Search được bật mặc định cho mọi tổ chức dùng gói Team và Enterprise, nhưng Owner cần hoàn tất thiết lập ban đầu trước khi các thành viên trong nhóm có thể sử dụng:

- Nhấp vào "Ask Your Org" ở thanh bên trái.

- Nhấp vào "Set up for your org" để tiếp tục (hoặc "Disable" để tắt tính năng này).

- Kết nối các công cụ của tổ chức. Bạn sẽ cần chọn một connector cho **Documents** (Tài liệu, như Google Drive hoặc SharePoint) và **Chat** (Trò chuyện, như Slack hoặc Microsoft Teams). Email được khuyến nghị kết nối nhưng không bắt buộc.

- Nhấp vào "+ Add more" để thiết lập thêm bất kỳ công cụ nào khác mà nhóm của bạn cần.

- Tùy chỉnh tên project. Tên bạn nhập sẽ hiển thị dưới dạng "Ask [Name]" trong thanh bên của mọi người.

- Thêm mô tả, sau đó nhấp vào "Finish set up."

Sau khi thiết lập hoàn tất, project này sẽ khả dụng cho tất cả thành viên trong tổ chức của bạn.

### Dành cho người dùng

Sau khi quản trị viên đã thiết lập Enterprise Search, bạn sẽ thấy project "Ask {Org Name}" được gắn dấu sao ở thanh bên của mình. Dưới đây là cách bắt đầu:

- Nhấp vào project đó trong thanh bên của bạn.

- Làm theo luồng hướng dẫn (onboarding) để kết nối với các dịch vụ được khuyến nghị.

- Xác thực với từng dịch vụ mà bạn muốn tìm kiếm (Slack, Google, Microsoft 365, v.v.).

- Bắt đầu đặt câu hỏi cho Claude về kho tri thức của tổ chức bạn.

Bạn bật càng nhiều Connectors thì kết quả tìm kiếm sẽ càng toàn diện. Bạn luôn có thể thêm các Connectors khác sau này bằng cách nhấp vào "Connect" trong phần Instructions của project.

## Khối lượng dữ liệu lớn như vậy … liệu có an toàn không?

Nói ngắn gọn là có. Enterprise Search chỉ hiển thị những nội dung mà bạn vốn đã có quyền truy cập trong công cụ gốc được kết nối. Thêm vào đó, các cuộc trò chuyện của bạn vẫn được giữ riêng tư, và dữ liệu đã kết nối không bị lập chỉ mục (index) hay lưu trữ riêng.

## Tự chiêm nghiệm sau bài học

Trước khi chuyển sang phần tiếp theo, hãy cân nhắc:

- Bạn thường hỏi đồng nghiệp những câu hỏi nào mà thực tế có thể tự tìm câu trả lời bằng cách tra cứu tài liệu và trao đổi nội bộ của tổ chức?

- Có tình huống onboarding hoặc đào tạo nào mà Enterprise Search có thể giúp thành viên mới bắt nhịp nhanh hơn không?

- Những nguồn dữ liệu nào sẽ có giá trị nhất để kết nối đối với vai trò cụ thể của bạn?

## Bước tiếp theo

Trong bài học tiếp theo, bạn sẽ tìm hiểu về Research — khả năng điều tra chuyên sâu, nhiều bước của Claude, vượt xa việc tra cứu nhanh để mang lại phân tích toàn diện.

Để biết thêm thông tin về Enterprise Search, hãy truy cập [Trung tâm Trợ giúp Anthropic](https://support.claude.com/en/articles/12489464-using-enterprise-search).
