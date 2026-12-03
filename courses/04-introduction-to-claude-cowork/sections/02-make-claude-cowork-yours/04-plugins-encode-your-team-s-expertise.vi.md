# 2.4 — Plugins: Mã hóa chuyên môn của đội ngũ

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 2:** Tùy biến Claude Cowork cho riêng bạn
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-cowork/plugins-cowork-as-a-specialist
- **Bản tiếng Anh gốc:** [`04-plugins-encode-your-team-s-expertise.en.md`](./04-plugins-encode-your-team-s-expertise.en.md)

---

###

## Bạn sẽ học được gì

*Thời lượng ước tính: 15 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Định nghĩa được plugin là gì và những thành phần nó đóng gói cùng nhau

- Nhận diện được hai dạng cấu trúc phổ biến của plugin

- Cài đặt hoặc tùy chỉnh một plugin cho một đầu việc thực tế của bạn

## Xem plugin mở khóa được điều gì

Video minh họa sự thay đổi khi quy trình làm việc của một đội ngũ không còn là sổ tay riêng của một cá nhân mà trở thành bộ công cụ dùng chung để ai cũng có thể cài đặt.

## Điểm chính cần nhớ

- **Plugin là một bộ skill được đóng gói xoay quanh một công việc.** Nếu một skill là một sổ tay hướng dẫn riêng lẻ, thì plugin tập hợp nhiều thành phần — gồm các skill cùng những connector và subagent mà chúng phụ thuộc vào. (Subagent là trợ lý chuyên biệt mà một skill có thể khởi tạo để xử lý một phần công việc trong ngữ cảnh riêng — ví dụ: một research subagent cho bước nghiên cứu, một drafting subagent cho bước soạn thảo.)

- **Plugin dạy cho Claude cách làm việc của đội ngũ bạn.** Cài đặt một plugin tài chính và Claude sẽ nắm được cách đội ngũ bạn phân tích cổ phiếu. Cài đặt một plugin pháp chế và Claude sẽ nắm được quy chuẩn hợp đồng của bạn. Chuyên môn đi theo gói cài đặt, không phụ thuộc vào từng cá nhân.

- **Anthropic phát hành sẵn các plugin cho những vai trò phổ biến** — tài chính, pháp chế, kinh doanh, marketing, hỗ trợ khách hàng, quản lý sản phẩm và nhiều lĩnh vực khác. Bạn có thể cài đặt để dùng ngay, tùy chỉnh lại hoặc tự xây dựng plugin riêng.

## Hai dạng plugin

Plugin có hai dạng chính — cả hai đều hữu ích và phổ biến.

**Dạng 1: Đóng gói trọn vẹn một quy trình đầu-cuối (end-to-end).** Khi công việc gồm nhiều bước tuần tự, bạn có thể đóng gói các skill cho từng bước vào một plugin để toàn bộ quy trình vận hành như một thể thống nhất. Ví dụ, một plugin chốt sổ cuối tháng có thể bao gồm các skill riêng biệt để trích xuất số liệu thực tế, lập bảng phân tích chênh lệch và soạn bản ghi nhớ trình hội đồng quản trị — mỗi skill là một bước trong quy trình tổng thể. Bất kỳ ai trong nhóm chỉ cần cài plugin là có ngay toàn bộ quy trình đúng theo cách bạn thực hiện.

**Dạng 2: Đóng gói các skill được đội ngũ sử dụng nhiều nhất.** Dạng này rất phù hợp cho tập hợp các đầu việc lặp đi lặp lại của nhóm. Bạn có thể gom những skill quan trọng nhất vào một plugin duy nhất. Ví dụ, một plugin tài chính có thể gồm các skill riêng cho phân tích chênh lệch, lập mô hình tài chính, soạn thảo bản ghi nhớ đầu tư và báo cáo hàng quý. Các skill này không phụ thuộc vào nhau — chúng đơn giản là những công cụ nhóm dùng thường xuyên nhất. Việc đóng gói giúp thành viên mới chỉ cần cài một lần là có đủ bộ công cụ của cả đội ngũ.

Khám phá phần tương tác dưới đây để xem các dạng cấu trúc khác nhau của plugin.

Hai plugin, hai dạng cấu trúc

Legal — bộ công cụ theo chức năng | Experiment Readout — quy trình đầu-cuối

### Legal

Tùy chỉnh…

Nguồn › Marketplace (Anthropic & Partners) · Phiên bản › 1.2.0 · Tác giả › Anthropic · Cập nhật lần cuối › 9 giờ trước

Mô tả › Các công việc về hợp đồng và rà soát mà đội ngũ pháp chế thực hiện nhiều nhất. Skills: Nhấp vào bất kỳ skill nào để xem chức năng.

Chỉnh sửa (redline) NDA theo sổ tay quy chuẩn nội bộ. ›/nda-review Trích xuất các điều khoản chính, mốc thời gian và nghĩa vụ từ bất kỳ hợp đồng nào. ›/contract-summary Tìm ngôn ngữ dự phòng đã được phê duyệt trước cho một điều khoản cụ thể. ›/clause-library Đánh dấu các vấn đề đặc thù theo khu vực pháp lý trong bản nháp. ›/regulatory-check Tra cứu hồ sơ công khai và lịch sử giao dịch trước đây. ›/counterparty-research

Connectors › Box · Egnyte · Slack · M365 · Atlassian

*Luôn giữ quyền kiểm soát.* Plugin giúp Claude vận hành quy trình của bạn, nhưng kết quả đầu ra vẫn do bạn rà soát và quyết định.

Điểm cốt lõi ở cả hai dạng: plugin là một gói được xây dựng xoay quanh *quy trình làm việc*. "Chuẩn bị gia hạn hợp đồng cho đội ngũ chăm sóc khách hàng" là một plugin. "Nghiên cứu cổ phiếu cho quỹ đầu tư" là một plugin. "Chu kỳ báo cáo hội đồng quản trị hàng tháng cho văn phòng CFO" cũng là một plugin.

## Cài đặt plugin từ Anthropic marketplace

Anthropic phát hành các plugin cho những vai trò phổ biến nhất trong công việc tri thức; mỗi plugin đều được xây dựng và duy trì như một điểm khởi đầu để bạn dùng ngay hoặc điều chỉnh cho phù hợp với đội ngũ. Bạn có thể tìm thấy chúng trong mục **Customize → Plugins** của Cowork. Hãy tìm plugin phù hợp với công việc của bạn, nhấp **Install**, rồi phê duyệt các connector mà plugin sử dụng. Các skill của plugin sẽ sẵn sàng ngay lập tức.

## Tùy chỉnh plugin cho phù hợp với đội ngũ

Plugin từ marketplace là một cấu hình mặc định chất lượng, nhưng chưa phải phiên bản cuối cùng. Các skill và connector bên trong mới chỉ phản ánh phiên bản tổng quát của quy trình; còn đội ngũ của bạn sẽ có mẫu tài liệu, định nghĩa và các bước riêng. Bạn có thể tùy chỉnh bất kỳ plugin nào đã cài đặt để khớp với thực tế đó.

Sau khi cài đặt plugin, hãy quay lại **Customize → Plugins → [Plugin name]** và nhấp **Customize**. Thao tác này sẽ mở ra một tác vụ Cowork mới, nơi bạn và Claude cùng phối hợp để tinh chỉnh plugin. Bạn có thể thêm một prompt khởi đầu bằng cách trỏ tới các tài nguyên cụ thể, chia sẻ ngữ cảnh, hoặc tải lên những ví dụ mẫu mà bạn muốn dùng làm cơ sở. Claude sau đó sẽ cập nhật plugin sao cho sát với ngữ cảnh thực tế của đội ngũ bạn.

Ví dụ, bạn có thể nhập như sau:

Đây là ba bản NDA gần nhất đã được redline của chúng tôi. Hãy cập nhật skill /nda-triage trong plugin này để định dạng và văn phong khớp với các bản mẫu này.

[Mở trong Cowork](https://claude.ai/new?surface=cowork&q=Here%20are%20our%20last%20three%20red-lined%20NDAs.%20Update%20the%20%2Fnda-triage%20skill%20in%20this%20plugin%20so%20the%20format%20and%20tone%20match%20these.)

Claude sẽ điều chỉnh plugin ngay tại chỗ. Bạn càng tinh chỉnh sát với công việc thực tế của đội ngũ, plugin càng mang lại nhiều giá trị đòn bẩy.

## Tự xây dựng plugin riêng

Nếu đội ngũ bạn có một quy trình chưa khớp với bất kỳ plugin nào hiện có, bạn có thể tự xây dựng một plugin bằng cách làm việc cùng Cowork. Công cụ này sẽ gom các skill mà quy trình cần, đính kèm các connector phụ thuộc và đóng gói lại để dễ dàng cài đặt vào không gian Cowork của bạn.

Hầu hết các đội ngũ đều bắt đầu từ quy mô nhỏ. Đầu tiên là một skill cho tác vụ lặp đi lặp lại nhiều nhất, rồi thêm một skill nữa. Đến khi có khoảng ba hoặc bốn skill cùng các connector quan trọng, bạn đã có một plugin đáng để chia sẻ — và bạn sẽ học cách chia sẻ nó với đội ngũ ở Bài 13.

Quản trị viên của bạn có thể đã phát hành sẵn các plugin cho tổ chức — hãy kiểm tra mục Directory (Customize → Plugins) trước khi tự xây dựng bất kỳ plugin nào.

## Thử ngay bây giờ

Hãy tìm các plugin phù hợp với công việc của bạn. Trong một cuộc hội thoại Cowork mới, hãy nhập:

/setup-claude

[Mở trong Cowork](https://claude.ai/new?surface=cowork&q=%2Fsetup-claude)

Skill này sẽ bắt đầu một cuộc phỏng vấn ngắn. Claude sẽ hỏi về loại công việc bạn đang làm, sau đó gợi ý plugin phù hợp nhất với nhu cầu của bạn. Bạn có thể dễ dàng thêm plugin ngay trong khung chat và dùng thử trực tiếp trong cuộc hội thoại. Sau khi cài đặt, hãy tùy chỉnh nó cho đội ngũ của bạn.

## Bước tiếp theo

Giờ đây bạn đã biến Cowork thành công cụ phù hợp cho một phần công việc của mình. Học phần tiếp theo sẽ hướng dẫn cách mở rộng Cowork ra ngoài ứng dụng desktop — sang trình duyệt và các ứng dụng M365, nơi phần lớn công việc diễn ra.

---

## Phụ đề / Lời giảng Video

Video của bài học này không có lời thuyết minh (chỉ trình chiếu màn hình kèm âm thanh nền).
