# 2.1 — Multiplayer agent khác gì so với các công cụ AI truyền thống?

- **Khóa học:** Xây dựng đội ngũ con người – agent hiệu quả (beta) · **Chương 2:** Điều gì giúp một agent trở thành đồng đội
- **Link bài học gốc:** https://academy.claude.com/courses/building-effective-human-agent-teams/how-multiplayer-agents-differ
- **Bản tiếng Anh gốc:** [`01-how-is-a-multiplayer-agent-different-from-traditional-ai-tools.en.md`](./01-how-is-a-multiplayer-agent-different-from-traditional-ai-tools.en.md)

---

Multiplayer agent (agent nhiều người dùng) có những khả năng khác biệt so với AI đơn lẻ (single-player AI). Chúng sở hữu danh tính riêng, bộ nhớ riêng và ngữ cảnh có thể chia sẻ xuyên suốt cả nhóm hoặc với các agent khác. Những khả năng này cho phép con người và agent cùng phối hợp hướng tới một mục tiêu chung.

## Cấu tạo của một multiplayer agent

ClaudeClaude · trình theo dõi ra mắt#launch-roomThông tin xác thực riêngBộ nhớNgữ cảnh dùng chung
Phát phần giải thích

Cấu tạo của một multiplayer agent

1×

Cấu tạo của một multiplayer agent · 1:27

Tóm tắtBản chép lời

Một chatbot truyền thống hoạt động dưới danh nghĩa của bạn và chỉ biết những gì bạn biết. Ngược lại, multiplayer agent có danh tính và thông tin xác thực riêng, một bộ nhớ được bồi đắp từ tất cả những người nó làm việc cùng, cùng với ngữ cảnh mà cả nhóm chia sẻ cho nó.

Một điểm khác biệt cốt lõi giữa single-player agent và multiplayer agent nằm ở danh tính. Single-player agent hoạt động như một phần mở rộng của chính bạn: nó dùng thông tin xác thực của bạn và biết những gì bạn biết. Tuy nhiên, multiplayer agent lại hoạt động với tư cách độc lập của riêng nó. Điều này có nghĩa là cả nhóm có thể cùng quyết định những tài nguyên nào nó được phép truy cập và những công cụ nào nó có thể sử dụng. Theo thời gian, bộ nhớ của nó được mở rộng từ mọi thành viên làm việc cùng, còn ngữ cảnh mà nhóm chia sẻ sẽ giúp nó luôn nắm bắt thông tin mới nhất.

## Thử nghiệm: tước bỏ một khả năng

Agent bắt đầu với đầy đủ trang bị. Hãy tắt từng khả năng một và xem tuần làm việc thay đổi ra sao.

### Tước bỏ một khả năng

Agent của nhóm Lantern, một tuần trước ngày ra mắt ứng dụng theo dõi sức khỏe.

Ba khả năng

Danh tính và thông tin xác thực riêng

Nó hoạt động bằng tên và tài khoản đăng nhập riêng, với các khóa truy cập vừa đúng với nhiệm vụ của mình.

Bộ nhớ dùng chung

Nó lưu giữ những gì học được từ mọi thành viên trong nhóm xuyên suốt các cuộc hội thoại.

Ngữ cảnh dùng chung

Nó tự động đọc những gì cả nhóm trao đổi trong #launch-room mà không cần ai nhắc.

Khi mọi thứ đều bật, cả tuần trôi chảy êm đẹp. Hãy tắt một khả năng đi và quan sát xem những ngày nào sẽ gặp trục trặc.

#### Tuần lễ ra mắt

- Thứ Hai  Ravi yêu cầu lập checklist ra mắt  Soạn xong trong hai phút. Chatbot nào cũng làm được việc này.

- Thứ Ba  Mara nhờ cập nhật checklist  Nó nhớ ngày 14 và quy tắc đóng băng (freeze rule). Xử lý gọn chỉ trong một tin nhắn.

- Thứ Tư  Jordan nhắn trong #launch-room: cắt bỏ banner giới thiệu (referral banner)  Nó đã đọc quyết định đó trong kênh. Kế hoạch ngày thứ Năm tự động loại bỏ các đầu việc liên quan đến tính năng giới thiệu.

- Thứ Năm  Agent thử truy cập thư mục thanh toán (billing)  Quyền truy cập của nó chỉ giới hạn trong phạm vi công việc, và một trình theo dõi ra mắt không có khóa vào mục thanh toán. Nó dừng lại ngay tại đó.

- Thứ Sáu  Bản tin tổng kết tuần gửi tới cả nhóm  Mọi thông tin về ngày tháng và quy tắc đóng băng đều chính xác, không ai phải giải thích lại bất kỳ điều gì.

Một nhóm phối hợp người – agent hiệu quả

## Điểm chính cần nhớ

- **Một multiplayer agent sở hữu ba khả năng cốt lõi:** danh tính và thông tin xác thực riêng, bộ nhớ dùng chung và ngữ cảnh dùng chung.

## Bài tập thực hành

### Công cụ hay đồng đội?

Vì sao? Bạn rất dễ bỏ sót những mảnh ghép này ở một công cụ mình vốn đã quen dùng.

- **Chọn một công cụ AI mà nhóm bạn thường xuyên sử dụng.** Trợ lý chat, công cụ ghi chú cuộc họp hay AI tích hợp sẵn trong trình soạn thảo tài liệu đều được.

- **Mở prompt bên dưới** và trả lời ba câu hỏi của nó.

- **Ghi lại thay đổi nhỏ nhất mà nó gợi ý.**

Nhóm tôi đang phụ thuộc vào một công cụ AI: [nêu tên công cụ và mục đích sử dụng]. Tôi muốn xác định xem nó chỉ là một công cụ cá nhân hay đã tiệm cận vai trò một đồng đội. Hãy hỏi tôi lần lượt từng câu một trong ba câu hỏi sau và chờ tôi trả lời từng câu: 1) Nó hoạt động dưới tên và tài khoản đăng nhập riêng của nó, hay dưới danh nghĩa của tôi? 2) Nó có ghi nhớ mục tiêu của nhóm giữa các cuộc hội thoại không, hay mỗi lần đều bắt đầu lại từ đầu? 3) Nó có thể đọc những gì nhóm tôi viết trong các không gian chung không, hay chỉ đọc được những gì tôi tự dán vào?

Sau đó, hãy cho tôi biết hiện tại nó thuộc loại nào, những gì nhóm tôi có thể đang phải giải thích lại hoặc đánh mất vì điều đó, và thay đổi nhỏ nhất giúp đưa nó tiến thêm một bước thành một người đồng đội.

Mở trong Claude

## Chiêm nghiệm sau bài học

- Những tác vụ nào trong nhóm bạn sẽ hưởng lợi từ một bộ hướng dẫn và ngữ cảnh dùng chung?

- Có quyết định nào gần đây chỉ được trao đổi miệng mà chưa từng được ghi chép lại không?

## Bước tiếp theo

Tiếp theo: mô hình nhóm phối hợp người – agent trông như thế nào trong thực tế.

---

## Phụ đề / Lời giảng Video

Một chatbot truyền thống hoạt động dưới danh nghĩa của bạn. Nó sử dụng thông tin xác thực và quyền hạn của bạn. Nó biết những gì bạn biết và sử dụng những công cụ bạn dùng.

Agent của bạn biết rất rõ về lĩnh vực chuyên môn của bạn, nhưng sẽ không nắm được những việc đồng nghiệp bạn đang làm hay các quyết định họ đã đưa ra về cách hoàn thành những đầu việc chung của nhóm.

Multiplayer AI sở hữu danh tính và thông tin xác thực riêng. Các multiplayer agent hoạt động với tư cách độc lập chứ không thay mặt bạn, và chúng có thể tương tác với nhiều người khác nhau theo thời gian, qua đó thu thập ngữ cảnh để lưu trữ vào bộ nhớ của mình.

Việc agent có thông tin xác thực riêng cho phép bạn cấp cho nó đúng quyền hạn và đúng công cụ cần thiết. Điều này cũng đảm bảo agent để lại lịch sử làm việc rõ ràng để bạn kiểm soát xem nó có hành động đúng như kỳ vọng hay không, từ đó huấn luyện và cải thiện hiệu suất của nó theo thời gian.

Mỗi thành viên trong nhóm đều có thể chia sẻ ngữ cảnh với một multiplayer agent và nó sẽ ngày càng am hiểu hơn theo thời gian. Nhưng dĩ nhiên, agent chỉ thông minh tới mức tương xứng với những gì bạn chia sẻ cho nó.

Tóm lại, để một agent trở thành thành viên thực thụ trong nhóm phối hợp người – agent, nó cần có thông tin xác thực riêng, bộ nhớ và ngữ cảnh dùng chung.
