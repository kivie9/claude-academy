# 3.3 — Research cho nghiên cứu chuyên sâu

- **Khóa học:** Claude 101 · **Chương 3:** Mở rộng khả năng của Claude
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/research-mode-for-deep-dives
- **Bản tiếng Anh gốc:** [`03-research-for-deep-dives.en.md`](./03-research-for-deep-dives.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Phạm vi gói hỗ trợ
> Research hiện khả dụng trên các gói trả phí (Pro, Max, Ultra, Team và Enterprise).
> Lưu ý quan trọng
> Tính năng tìm kiếm web phải được bật để Research có thể hoạt động. Nếu bạn chưa bật tìm kiếm web, bạn có thể bật ngay trong cùng menu +. Nếu bạn đang sử dụng giao diện Claude mới, sẽ không có nút bật/tắt tìm kiếm web riêng — Claude sẽ tự động tìm kiếm web khi cần thiết.

## Bạn sẽ học được gì

*Thời lượng ước tính: 12 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Giải thích được chức năng của Research: điều tra thông tin một cách có hệ thống từ nhiều nguồn

- Xác định được thời điểm nên dùng Research để thu thập thông tin toàn diện

- Hiểu cách Research sử dụng Thinking để lập kế hoạch tiếp cận trước khi thu thập thông tin

- Viết được các prompt hiệu quả cho Research khi thực hiện những nghiên cứu phức tạp

## Nghiên cứu cùng Claude

## Điểm chính cần nhớ

- **Research thay đổi hoàn toàn cách Claude tìm kiếm và phân tích thông tin.** Thay vì chỉ thực hiện một lượt tìm kiếm đơn lẻ, Claude vận hành theo cơ chế agentic (tự chủ từng bước) — thực hiện nhiều lượt tìm kiếm nối tiếp và bổ trợ lẫn nhau, đồng thời tự xác định chính xác nội dung cần điều tra tiếp theo. Claude sẽ tự động khai thác các góc nhìn khác nhau của câu hỏi và xử lý các vấn đề còn bỏ ngỏ một cách có hệ thống.

- **Research mất nhiều thời gian hơn tìm kiếm thông thường** — khoảng vài phút hoặc lâu hơn tùy thuộc vào câu hỏi. Lý do là vì đây không phải một lượt tra cứu đơn lẻ: Claude có thể triển khai nhiều lượt tìm kiếm cùng lúc, đôi khi quét qua hàng trăm nguồn dữ liệu, rồi tổng hợp các kết quả tìm được thành một câu trả lời duy nhất. Quá trình này không thể diễn ra tức thì.

- **Research kết hợp cùng Thinking để Claude lập kế hoạch tiếp cận trước khi tìm kiếm.** Claude chia nhỏ một yêu cầu phức tạp thành các phần dễ xử lý hơn, sau đó thu thập đúng thông tin mà từng phần cần.

- **Trích dẫn giúp việc kiểm chứng trở nên dễ dàng.** Research cung cấp câu trả lời chi tiết kèm theo các trích dẫn dễ kiểm tra, giúp bạn tin tưởng vào kết quả của Claude và nhanh chóng tự đối chiếu nguồn thông tin.

## Research là gì?

Research là một tính năng nâng cao giúp biến Claude từ một trợ lý hội thoại thành một nhà nghiên cứu có hệ thống. Khi bạn bật Research, Claude không chỉ trả lời câu hỏi một cách đơn thuần mà sẽ khảo sát vấn đề từ nhiều góc độ, tổng hợp thông tin từ khắp mạng web cũng như các tích hợp bạn đã kết nối.

Hãy hình dung tính năng này như một trợ lý nghiên cứu lành nghề: thu thập thông tin, đối chiếu chéo các nguồn và biên soạn thành một báo cáo toàn diện trong khi bạn vẫn tập trung vào công việc riêng của mình.

Research đặc biệt hữu ích khi bạn cần nhiều hơn một câu trả lời nhanh. Tính năng này được thiết kế cho những tình huống đòi hỏi sự thấu hiểu sâu sắc: phải tập hợp thông tin từ nhiều nguồn, so sánh các quan điểm khác nhau và tổng hợp kết quả thành những nhận định có thể áp dụng ngay.

## Khi nào nên dùng Research

Hiểu rõ khi nào nên dùng Research thay vì các khả năng khác của Claude sẽ giúp bạn đạt được kết quả tốt nhất cho từng nhu cầu cụ thể.

[Nội dung nhúng: Có nên dùng Research hay không? — bài tập tương tác](https://academy.claude.com/embed/courses/claude-101/ResearchOrNot?lesson=research-mode-for-deep-dives&props=%7B%22title%22%3A%22Research%20or%20not%3F%20%E2%80%94%20interactive%20exercise%22%7D)

**Hãy dùng Research khi bạn cần:**

- Các báo cáo toàn diện tổng hợp thông tin từ nhiều nguồn

- Phân tích chuyên sâu trên web và các tích hợp đã kết nối của bạn (như Google Workspace)

- Những cuộc tìm hiểu kỹ lưỡng mà thông thường bạn phải mất hàng giờ làm thủ công

- Phân tích so sánh, chẳng hạn như đánh giá đối thủ cạnh tranh hoặc các lựa chọn nhà cung cấp

- Báo cáo đi kèm trích dẫn để bạn có thể kiểm chứng

**Research rất lý tưởng cho các tác vụ như:**

- Phân tích thị trường và nghiên cứu đối thủ cạnh tranh

- Lập kế hoạch cho các dự án phức tạp, chẳng hạn như tổ chức sự kiện gắn kết đội ngũ (team offsite) hoặc ra mắt sản phẩm

- Tổng hợp thông tin từ email, lịch và tài liệu của bạn

- Tạo tài liệu kỹ thuật dựa trên nhiều nguồn tham khảo

- Chuẩn bị báo cáo tóm tắt đòi hỏi thông tin cập nhật và đã được xác thực

**Thay vào đó, hãy cân nhắc dùng tìm kiếm web thông thường khi:**

- Bạn cần một dữ kiện nhanh, cụ thể (như giá cổ phiếu hôm nay hoặc địa chỉ của một công ty)

- Câu trả lời chỉ cần một hoặc hai nguồn thông tin

- Tốc độ quan trọng hơn mức độ toàn diện

**Thay vào đó, hãy cân nhắc bật Thinking khi:**

- Bạn cần suy luận chuyên sâu về một bài toán phức tạp mà không cần thông tin từ bên ngoài

- Bạn đang giải quyết bài toán toán học, gỡ lỗi mã nguồn (debugging) hoặc phân tích logic

- Câu trả lời đến từ việc lập luận giải quyết vấn đề thay vì thu thập thông tin

**Thay vào đó, hãy cân nhắc dùng tìm kiếm doanh nghiệp (enterprise search) khi:**

- Bạn cần câu trả lời khai thác từ kho tri thức nội bộ của tổ chức — tài liệu, chuỗi tin nhắn Slack, email, biên bản cuộc họp

- Bạn đang trong quá trình hội nhập nhân sự mới (onboarding) và muốn nhanh chóng tìm hiểu cách công ty xử lý một vấn đề nào đó (như chính sách, quy trình hoặc các quyết định trước đây)

- Bạn đang đặt câu hỏi mang tính đặc thù riêng của công ty, không có trên mạng web công khai

## Cách Research hoạt động

Khi bật Research, bạn đang kích hoạt một quy trình nhiều bước theo cơ chế agentic, vượt xa một lượt tìm kiếm web đơn giản. Claude tự chủ quyết định nội dung cần tìm tiếp theo dựa trên những gì đã phát hiện, lần theo các manh mối và lấp đầy những khoảng trống thông tin mà không cần bạn phải chỉ dẫn từng bước.

- **Bước 1: Claude lập kế hoạch tiếp cận.** Trước khi tìm kiếm, Claude suy nghĩ thấu đáo về hướng đi: phân tách yêu cầu của bạn, xác định những thông tin cần có và lên kế hoạch khai thác các khía cạnh khác nhau của câu hỏi.

- **Bước 2: Claude thực hiện nhiều lượt tìm kiếm.** Thay vì chỉ chạy một lần tìm kiếm duy nhất, Claude thực hiện hàng loạt lượt tìm kiếm nối tiếp và bổ trợ cho nhau. Dựa vào kết quả thu được, Claude quyết định bước điều tra tiếp theo, bám sát các đầu mối tiềm năng và bù đắp các thông tin còn thiếu.

- **Bước 3: Claude tổng hợp kết quả.** Sau khi thu thập thông tin từ nhiều nguồn — bao gồm mạng web và các tích hợp đã kết nối như Gmail, Google Calendar hay Google Drive — Claude biên tập toàn bộ nội dung thành một báo cáo đầy đủ và có cấu trúc rõ ràng.

- **Bước 4: Claude cung cấp trích dẫn.** Mọi nhận định trong báo cáo Research đều được gắn liên kết về nguồn gốc, giúp bạn dễ dàng kiểm chứng thông tin và tìm hiểu sâu hơn khi cần.

## Sử dụng Research trong thực tế

Dưới đây là cách bật và sử dụng Research:

- Nhấn vào nút **+** ở góc dưới bên trái giao diện trò chuyện

- Chọn **Research** từ menu — mục này sẽ được tô sáng sau khi kích hoạt

- Nhập prompt của bạn và gửi đi

- Claude sẽ xử lý ở chế độ nền, và bạn sẽ thấy các chỉ báo tiến độ trong lúc Claude tìm kiếm và phân tích

Lưu ý quan trọng

Tính năng tìm kiếm web phải được bật để Research có thể hoạt động. Nếu bạn chưa bật tìm kiếm web, bạn có thể bật ngay trong cùng menu **+**.

### Mẹo viết prompt hiệu quả cho Research

Vì một lượt chạy Research mất vài phút thay vì vài giây, việc đầu tư thời gian trau chuốt prompt sẽ mang lại kết quả xứng đáng. Dưới đây là một số chiến lược hữu ích:

- **Nêu cụ thể mục tiêu của bạn.** Thay vì viết "Hãy cho tôi biết về thị trường xe điện", hãy thử "Phân tích thị trường pin xe điện — xác định các doanh nghiệp chủ chốt, xu hướng công nghệ và những thách thức về chuỗi cung ứng có thể ảnh hưởng đến quyết định đầu tư."

- **Chỉ rõ các phần hoặc cấu trúc bạn mong muốn.** Claude sẽ sắp xếp kết quả nghiên cứu theo đúng cấu trúc bạn đưa ra. Ví dụ: "So sánh các lựa chọn địa điểm tổ chức team offsite bao gồm: vị trí và khả năng di chuyển, không gian họp và tiện nghi, dịch vụ ăn uống, cùng các yếu tố về chi phí."

- **Đưa vào các ràng buộc liên quan.** Mức ngân sách, mốc thời gian, yêu cầu về địa lý và các thông số khác sẽ giúp Claude tập trung nghiên cứu vào những phương án phù hợp.

- **Nhờ Claude hỗ trợ tinh chỉnh prompt.** Nếu bạn chưa chắc nên đặt câu hỏi nghiên cứu như thế nào, bạn hoàn toàn có thể nhờ Claude giúp viết một prompt tốt hơn cho Research trước khi bật tính năng này.

### Làm việc với các tích hợp đã kết nối

Khi bạn đã kết nối Google Workspace hoặc các tích hợp khác, Research sẽ trở nên mạnh mẽ hơn nữa. Claude có thể lấy ngữ cảnh từ email, lịch và tài liệu của bạn song song với việc nghiên cứu trên web.

Ví dụ, bạn có thể yêu cầu Claude:

- “Tóm tắt những gì đã được thảo luận về Dự án X qua email và Slack của tôi, sau đó nghiên cứu các phương pháp hay nhất (best practices) trong ngành cho những sáng kiến tương tự”[Mở trong Claude](https://claude.ai/new?q=Summarize%20what%27s%20been%20discussed%20about%20Project%20X%20across%20my%20emails%20and%20Slack%2C%20then%20research%20industry%20best%20practices%20for%20similar%20initiatives)

- “Rà soát lịch hẹn của tôi trong tuần tới và nghiên cứu về từng công ty mà tôi sẽ gặp”[Mở trong Claude](https://claude.ai/new?q=Review%20my%20calendar%20commitments%20for%20next%20week%20and%20research%20each%20company%20I%27m%20meeting%20with)

- “Tìm tất cả tài liệu nội bộ về chiến lược định giá của chúng ta và so sánh với cách các đối thủ đang định vị sản phẩm”[Mở trong Claude](https://claude.ai/new?q=Find%20all%20internal%20documents%20about%20our%20pricing%20strategy%20and%20compare%20to%20how%20competitors%20are%20positioning%20themselves)

Khi sử dụng Research cùng các tích hợp, bạn có thể định hướng Claude bằng những câu như "Lấy ngữ cảnh liên quan từ Google Drive của tôi" hoặc "Bổ sung thêm thông tin từ các email gần đây của tôi về chủ đề này."

## Câu hỏi suy ngẫm

Trước khi chuyển sang phần tiếp theo, hãy thử suy nghĩ:

- Trong công việc của bạn, những tác vụ nghiên cứu nào thường đòi hỏi phải thu thập thông tin từ nhiều nguồn?

- Việc kết hợp Research với các tích hợp đã kết nối (như Google Workspace) có thể thay đổi quy trình làm việc của bạn như thế nào?

- Có câu hỏi phức tạp nào bạn vẫn đang trì hoãn vì nghĩ rằng sẽ mất quá nhiều thời gian để nghiên cứu không?

## Tiếp theo

Trong phần tiếp theo, chúng ta sẽ tổng hợp lại toàn bộ kiến thức. Bạn sẽ thấy mọi điều đã học kết hợp với nhau như thế nào qua các tình huống ứng dụng thực tế được phân theo vai trò, đồng thời khám phá thêm những cách tương tác với Claude ngoài giao diện web.

Để biết thêm thông tin về tính năng Research, bao gồm các video hướng dẫn, hãy truy cập [Anthropic Help Center](https://support.claude.com/en/articles/11088861-using-research-on-claude-ai).
