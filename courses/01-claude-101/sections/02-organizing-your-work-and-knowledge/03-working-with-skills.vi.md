# 2.3 — Làm việc với Skills

- **Khóa học:** Claude 101 · **Chương 2:** Tổ chức công việc và kiến thức của bạn
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/working-with-skills
- **Bản tiếng Anh gốc:** [`03-working-with-skills.en.md`](./03-working-with-skills.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Claude Cowork nay chỉ còn gọi là Claude. Những gì bạn học ở đây vẫn hoạt động bình thường — bạn chỉ cần yêu cầu trực tiếp Claude

## Bạn sẽ học được gì

*Thời lượng ước tính: 16 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Giải thích được Skills là gì và cách Claude sử dụng chúng

- Nhận biết các Skills tích hợp sẵn của Anthropic cho việc tạo tài liệu

- Bật và quản lý Skills trong phần cài đặt của bạn

## Skills là gì?

Skills là các thư mục chứa hướng dẫn, script và tài nguyên mà Claude tải động khi cần để nâng cao hiệu quả xử lý các tác vụ chuyên biệt. Hãy hình dung chúng như những gói chuyên môn — giúp hướng dẫn Claude hoàn thành các tác vụ cụ thể một cách nhất quán và lặp lại được.

Bạn đã từng thấy Skills hoạt động nếu trước đây bạn từng dùng Claude để tạo bảng tính Excel, bài thuyết trình PowerPoint, tài liệu Word hoặc tệp PDF. Những khả năng tạo tệp đó đều được vận hành bởi Skills chạy ngầm phía sau. Nhưng Skills còn làm được nhiều hơn thế. Các Custom Skills (skill tùy chỉnh) có thể chuẩn hóa toàn bộ các quy trình làm việc lặp lại — chẳng hạn như phương pháp phân tích biến động theo quý, quy trình rà soát giọng điệu thương hiệu hoặc danh sách kiểm tra tuân thủ — để Claude luôn thực hiện đúng những bước chặt chẽ như nhau trong mọi lần.

## Các loại Skills

Có hai nhóm Skills chính mà bạn sẽ gặp:

- **Anthropic Skills** do chính Anthropic tạo và duy trì. Nhóm này bao gồm các khả năng tạo tài liệu nâng cao cho tệp Excel, Word, PowerPoint và PDF. Claude sẽ tự động gọi chúng khi phù hợp, nên bạn không cần thao tác gì đặc biệt để sử dụng.

- **Custom Skills** là các skill do bạn hoặc tổ chức của bạn tự tạo cho những quy trình chuyên biệt và tác vụ đặc thù theo lĩnh vực. Ví dụ: bạn có thể tạo một skill để áp dụng bộ quy chuẩn thương hiệu của công ty vào bài thuyết trình, định dạng biên bản cuộc họp theo mẫu cố định, hoặc chạy các quy trình phân tích dữ liệu của tổ chức.

## Bật tính năng Skills

Skills khả dụng trên tất cả các gói dịch vụ. Để sử dụng Skills, bạn cần bật tính năng thực thi mã và tạo tệp (Code execution and file creation), vì Skills cần môi trường tính toán sandbox bảo mật của Claude để hoạt động.

Cách bật Skills như sau:

- Truy cập **Settings > Capabilities**

- Đảm bảo tùy chọn **Code execution and file creation** đã được bật

- Cuộn xuống mục **Skills**

- Bật hoặc tắt từng skill riêng lẻ tùy theo nhu cầu

Đối với **gói Enterprise**, Chủ sở hữu tổ chức (Owner) phải bật cả Code execution và Skills trong phần cài đặt Admin trước thì từng thành viên mới có thể truy cập được.

Đối với **gói Team**, tính năng này được bật mặc định ở cấp độ tổ chức.

Sau khi bật, bạn sẽ thấy danh sách các Skills khả dụng trong phần cài đặt, bao gồm các Skills tích hợp sẵn của Anthropic và mọi Custom Skills mà bạn đã tải lên.

## Sử dụng Skills trong thực tế

Điểm tiện lợi của Skills là bạn thường không cần phải bận tâm đến chúng — Claude sẽ tự động chọn skill phù hợp dựa trên yêu cầu của bạn. Dưới đây là một số ví dụ về prompt sẽ kích hoạt Skills:

- “Tạo một bảng tính Excel theo dõi chi tiêu hằng tháng kèm công thức tính tổng” [Mở trong Claude](https://claude.ai/new?q=Create%20an%20Excel%20spreadsheet%20tracking%20monthly%20expenses%20with%20formulas%20for%20totals)

- “Chuyển tài liệu ghi chú cuộc họp này thành bài thuyết trình PowerPoint” [Mở trong Claude](https://claude.ai/new?q=Turn%20this%20meeting%20notes%20document%20into%20a%20PowerPoint%20presentation)

- “Tạo một báo cáo PDF tóm tắt dữ liệu này” [Mở trong Claude](https://claude.ai/new?q=Generate%20a%20PDF%20report%20summarizing%20this%20data)

- “Xây dựng một mô hình tài chính trên Excel kèm phân tích kịch bản” [Mở trong Claude](https://claude.ai/new?q=Build%20a%20financial%20model%20in%20Excel%20with%20scenario%20analysis)

Khi Claude sử dụng một Skill, bạn sẽ thấy nó được nhắc tới trong chuỗi suy nghĩ (chain of thought) của Claude trong lúc xử lý. Kết quả đầu ra sẽ là một tệp có thể tải về máy tính hoặc lưu trực tiếp lên Google Drive. (Trên các gói trả phí có bật Claude Slides và Claude Docs, việc yêu cầu tạo slide hoặc tài liệu có thể tạo ra một artifact thay thế — nơi bạn có thể tiếp tục chỉnh sửa cùng Claude rồi xuất tệp khi hoàn tất. Bài học "Tạo nội dung với Artifacts" sẽ giải thích sự khác biệt giữa hai hình thức này.)

## Thực thi trên tệp

**Claude cùng bạn xử lý slide, bảng tính và chỉnh sửa hợp đồng (redlines)**

Chính khả năng này giúp Claude có thể làm việc trực tiếp với **các tệp thực tế của bạn** (trong một môi trường biệt lập) để tạo ra các phiên bản cập nhật (lưu ý: khi bạn tải tệp lên trong Chat, Claude sẽ tạo phiên bản mới chứ không sửa đè trực tiếp lên tệp gốc). Hãy tải lên slide, bảng tính, hợp đồng (hoặc bất kỳ tệp .xlsx, .pptx, .docx hay .pdf nào) và xem Claude tạo slide, thực hiện phân tích cũng như thêm các đề xuất chỉnh sửa. Khi Claude hoàn tất, bạn có thể tải xuống các tệp này hoặc mở trực tiếp trong Drive.

Lưu ý: Để sử dụng các khả năng này, bạn cần cấp cho Claude quyền truy cập vào các nguồn dữ liệu bên ngoài. Chỉ cần bật tùy chọn Allow limited network access khi được nhắc:

![Claude requesting permission to access external data, with the "Allow limited network access" toggle turned on](https://academy.claude.com/assets/content/f1d96f79e3a8512f.png)

### Lưu ý về bảo mật

Vì Skills có thể chứa mã thực thi, bạn nên sử dụng chúng một cách thận trọng:

- Chỉ cài đặt các Custom Skills từ những nguồn đáng tin cậy

- Các Skills tích hợp sẵn của Anthropic đã được kiểm thử và duy trì bởi Anthropic

- Các Custom Skills bạn tải lên ở chế độ riêng tư, chỉ thuộc tài khoản cá nhân của bạn

- Nếu bạn cài đặt một Custom Skill từ nguồn bên ngoài, hãy xem xét kỹ nội dung bên trong trước khi sử dụng để hiểu rõ nó làm gì.

## Tạo Custom Skills

Dù các Skills tích hợp sẵn của Anthropic đã đáp ứng tốt những tác vụ tạo tài liệu phổ biến, sức mạnh thực sự của Skills nằm ở việc bạn tự tạo skill cho riêng mình. Custom Skills cho phép bạn truyền đạt cho Claude quy trình làm việc đặc thù, quy chuẩn thương hiệu và cách thức vận hành của riêng bạn — để Claude có thể tự động áp dụng kiến thức đó bất cứ khi nào phù hợp.

Cách dễ nhất để tạo một Custom Skill là trò chuyện trực tiếp với chính Claude. Bạn không cần viết code hay tạo tệp thủ công — Claude sẽ tự xử lý toàn bộ cấu trúc kỹ thuật cho bạn.

Cách tạo một Skill qua hội thoại như sau:

- **Bắt đầu một cuộc trò chuyện mới** và cho Claude biết bạn muốn tạo gì. Ví dụ: "Tôi muốn tạo một skill để viết báo cáo tổng kết kinh doanh hằng quý" hoặc "Tôi cần một skill áp dụng quy chuẩn thương hiệu của công ty vào bài thuyết trình."

- **Trả lời các câu hỏi của Claude.** Claude sẽ hỏi thăm chi tiết về quy trình làm việc của bạn với những câu như: Skill này nên làm gì? Đầu ra đạt chuẩn cho loại công việc này cần đáp ứng yếu tố nào? Bạn có thể nêu ví dụ về những lúc bạn sẽ dùng skill này không?

- **Tải lên tài liệu tham khảo** nếu có. Các mẫu có sẵn, hướng dẫn phong cách (style guide), tài nguyên thương hiệu hoặc những sản phẩm mẫu mà bạn tâm đắc đều giúp Claude hiểu chính xác điều bạn mong muốn.

- **Lưu skill của bạn.** Khi hoàn tất, Claude sẽ tạo một tệp chứa skill được cấu trúc chuẩn chỉnh. Bạn chỉ cần lưu lại là skill đã sẵn sàng để Claude sử dụng.

**Xem danh sách skills của bạn.** Hãy tìm tab Customize ở thanh bên trái. Tại đây, bạn có thể xem toàn bộ các skills khả dụng và thậm chí chỉnh sửa những skill mình đang dùng theo cách thủ công hoặc thông qua trò chuyện với Claude.

Custom Skill của bạn sẽ xuất hiện trong danh sách Skills cùng với các Skills tích hợp sẵn của Anthropic. Từ đó trở đi, Claude sẽ tự động gọi skill này mỗi khi bạn xử lý các tác vụ liên quan — không cần kích hoạt thủ công. Bạn cũng có thể cải thiện skill qua từng vòng lặp — chỉ cần yêu cầu Claude chỉnh sửa skill và Claude sẽ tự cập nhật các tệp cho bạn.

## So sánh Skills và Projects

Có thể bạn sẽ thắc mắc — nếu cả Skills và Projects đều giúp cung cấp thêm ngữ cảnh cho Claude, vậy khi nào nên dùng cái nào? Hãy hiểu đơn giản thế này: **Projects lưu trữ kiến thức, còn Skills thực thi tác vụ**.

**Projects** đóng vai trò là trung tâm kiến thức. Chúng lưu giữ các tài liệu tham khảo mà Claude cần để hiểu công việc của bạn — chẳng hạn như tài liệu đặc tả dự án, ghi chú cuộc họp, tài liệu nghiên cứu. Khi bạn tải tệp lên một project, Claude sẽ khai thác thông tin đó xuyên suốt mọi cuộc trò chuyện trong project ấy.

**Skills** đóng vai trò là bộ máy quy trình. Chúng mã hóa *cách thức* Claude nên thực thi một tác vụ — các bước cụ thể, trình tự thao tác và phương pháp luận mà bạn muốn Claude tuân theo mỗi lần. Skills phát huy thế mạnh nhất khi bạn có những quy trình lặp đi lặp lại cần Claude thực hiện một cách nhất quán.

Hai tính năng này bổ trợ lẫn nhau. Một skill có thể tham chiếu đến kiến thức được lưu trong một project — ví dụ, skill "chuẩn bị cuộc gọi khách hàng" của bạn có thể lấy dữ liệu từ hồ sơ khách hàng đã tải lên kho kiến thức của project. Project cung cấp phần *cái gì* (thông tin), còn skill cung cấp phần *như thế nào* (quy trình).

|  | Projects | Skills |

| **Mục đích** | Lưu trữ kiến thức để Claude tham chiếu | Định nghĩa quy trình để Claude thực thi |

| **Phù hợp nhất cho** | Ngữ cảnh dài hạn, tài liệu tham khảo, cộng tác nhóm | Quy trình lặp lại, tác vụ nhiều bước, phương pháp luận nhất quán |

| **Ví dụ** | Kho thông tin khách hàng, trợ lý nghiên cứu, công cụ tạo phản hồi | Quy chuẩn quy trình (như thương hiệu hoặc pháp lý), viết nháp blog, tạo PDF |

| **Phạm vi duy trì** | Kiến thức sẵn có xuyên suốt mọi cuộc trò chuyện trong project | Hướng dẫn được áp dụng khi skill được kích hoạt |

## Suy ngẫm cuối bài

Trước khi chuyển sang phần tiếp theo, bạn hãy thử suy ngẫm:

- Bạn thường xuyên tạo những loại tài liệu nào có thể tận dụng các Skills tích hợp sẵn của Claude?

- Trong công việc của bạn có những quy trình lặp đi lặp lại nào phù hợp để xây dựng thành Skills tùy chỉnh không?

- Skills có thể thay đổi cách bạn tiếp cận việc tạo tài liệu và phân tích dữ liệu như thế nào?

## Bước tiếp theo

Trong loạt bài học tiếp theo, bạn sẽ bắt đầu mở rộng phạm vi hoạt động của Claude với Connectors. Những công cụ mạnh mẽ này giúp việc thu thập thông tin diễn ra liền mạch, đồng thời mang lại cho Claude khả năng thực hiện hành động ngay bên trong các công cụ mà bạn đang sử dụng để làm việc.

Để tìm hiểu thêm về Skills, bao gồm cách tự tạo Skills tùy chỉnh cho riêng bạn, hãy truy cập [Anthropic Help Center](https://support.claude.com/en/articles/12512176-what-are-skills).
