# 3.1 — Chat, Projects, Artifacts và Research

- **Khóa học:** Nền tảng & Hệ thống Model Claude · **Chương 3:** Các điểm truy cập cốt lõi
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh gốc:** [`01-chat-projects-artifacts-research.en.md`](./01-chat-projects-artifacts-research.en.md)

---

*Bài giảng · Các điểm truy cập cốt lõi · · · 10 phút*

Claude xuất hiện trong một giao diện thống nhất, nhưng giao diện đó cung cấp bốn điểm truy cập (entry point) làm việc riêng biệt: Chat, Projects, Artifacts và Research Mode. Chọn đúng công cụ trước khi bắt tay vào việc sẽ quyết định phiên làm việc hiệu quả đến đâu và ngữ cảnh bạn xây dựng hôm nay có được kế thừa sang ngày mai hay không.

### Thẻ: Chat

**Chat** là điểm truy cập mặc định cho một cuộc hội thoại tự do. Chat được lưu vào lịch sử để bạn tiếp tục sau này, đồng thời Memory cùng tính năng tìm kiếm lịch sử chat có thể mang ngữ cảnh quan trọng sang phiên mới; điều Chat không có là tính bền vững chủ đích của Project với bộ chỉ dẫn cố định và kho tri thức chọn lọc. Hãy dùng Chat cho các câu hỏi đơn lẻ, bản nháp nhanh, thử nghiệm prompt và các tác vụ không lặp lại. Chat rất phù hợp với mọi công việc bắt đầu và kết thúc gọn trong một phiên. Tuy nhiên, khi bạn thấy mình mở một Chat mới rồi lại dán đúng đoạn thông tin nền tuần trước từng dán, luồng công việc đó đã vượt quá sức chứa của Chat.

### Thẻ: Projects

**Projects** là các không gian làm việc bền vững. Một Project lưu giữ ba thành phần:

- **Chỉ dẫn cố định (Standing instructions):** những gì Claude cần biết và thực hiện nhất quán trong mọi cuộc hội thoại thuộc không gian này

- **Kho tri thức (Knowledge base):** tài liệu, chính sách và tệp tham chiếu chỉ cần tải lên một lần để Claude sử dụng mà không phải tải lại ở mỗi phiên

- **Lịch sử hội thoại:** mỗi Project duy trì danh sách hội thoại riêng, tách biệt với lịch sử hội thoại chung của bạn. Các cuộc trò chuyện trong cùng một Project dùng chung chỉ dẫn và kho tri thức của Project đó, nhưng không tự chia sẻ ngữ cảnh trực tiếp giữa các đoạn chat với nhau.

Projects giải quyết sự lãng phí năng suất phổ biến nhất khi làm việc chuyên môn cùng AI: phải giải thích lại cùng một bối cảnh ở mỗi phiên. Bạn chỉ cần thiết lập ngữ cảnh một lần trong phần chỉ dẫn cố định và kho tri thức của Project. Mọi cuộc trò chuyện sau đó đều khởi đầu với đầy đủ ngữ cảnh đã sẵn sàng.

khi nào một Project đáng để xây dựng

Tác vụ có tính lặp lại, bối cảnh nền ổn định và định dạng đầu ra nhất quán. Nếu thỏa mãn từ hai điều kiện trở lên, một Project sẽ tiết kiệm nhiều thời gian hơn công sức bỏ ra để thiết lập.

### Thẻ: Artifacts

**Artifacts** là định dạng đầu ra phù hợp khi kết quả là một sản phẩm hoàn chỉnh thay vì một câu trả lời hội thoại. Khi Claude tạo một Artifact, nó hiển thị thành một khối độc lập, có thể chỉnh sửa nằm cạnh khung chat thay vì trôi theo luồng tin nhắn. Hãy dùng Artifacts cho bản thảo tài liệu, bảng dữ liệu, báo cáo định dạng chuẩn và mã nguồn. Dùng phản hồi nội tuyến (inline) cho những câu trả lời bạn sẽ xử lý tiếp ngay trong cuộc trò chuyện.

### Thẻ: Research

**Research** cho phép tổng hợp chuyên sâu từ nhiều nguồn (có trên các gói trả phí). Chat thông thường vẫn tìm kiếm web được: tính năng tìm kiếm web khả dụng trên mọi gói Claude dưới dạng nút bật/tắt theo từng đoạn chat ở khung nhập liệu; trên các gói Team và Enterprise, Owner hoặc Primary Owner phải bật tìm kiếm web cho workspace trong phần cài đặt năng lực của tổ chức trước khi thành viên có thể sử dụng. Tài liệu chính thức không quy định rõ nút này mặc định bật hay tắt. Research còn tiến xa hơn: nó thực hiện tìm kiếm nhiều bước trên hàng loạt nguồn khác nhau rồi tổng hợp lại. Hãy dùng Research khi tác vụ cần điều tra sâu qua nhiều nguồn hoặc tổng hợp thông tin thời sự vượt quá mức tra cứu nhanh.

## Logic lựa chọn

| Loại tác vụ | Điểm truy cập |
| --- | --- |
| Câu hỏi đơn lẻ hoặc việc nhanh, không có kế hoạch tái sử dụng | Chat |
| Công việc lặp lại với yêu cầu bối cảnh ổn định | Project |
| Đầu ra là một sản phẩm hoàn chỉnh để người nhận mở và đọc | Artifact |
| Cần điều tra hoặc tổng hợp chuyên sâu từ nhiều nguồn (tra cứu nhanh thông tin mới: dùng web search trong Chat) | Research |
