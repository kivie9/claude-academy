# 2.2 — Tính chủ động: để Claude trả lời mà không cần gắn thẻ

- **Khóa học:** Giới thiệu về Claude Tag · **Chương 2:** Định hình cách Claude hoạt động trong các channel của bạn
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/proactivity-let-claude-reply-without-being-tagged
- **Bản tiếng Anh gốc:** [`02-proactivity-let-claude-reply-without-being-tagged.en.md`](./02-proactivity-let-claude-reply-without-being-tagged.en.md)

---

## Chỉ giữ một loại công việc trong mỗi kênh

Khi bạn thêm Claude vào một kênh, những gì nó biết đều đến từ kênh đó: lịch sử trò chuyện, các hướng dẫn và bộ nhớ được lưu tại đó, cùng các công cụ được kết nối với kênh. Hãy giữ một loại công việc duy nhất trong mỗi kênh, đi kèm với các công cụ phù hợp, và Claude sẽ học rất tốt công việc đó. Đó chính là điều biến nó thành một chuyên gia riêng cho kênh.

## Để Claude trả lời mà không cần gắn thẻ

Claude đọc nội dung trong kênh một cách liên tục, nên nó có thể nhận ra khi nào một tin nhắn đặt câu hỏi mà nó trả lời được hoặc mô tả công việc mà nó có thể tiếp nhận. Với [các tùy chọn kiểm soát tính chủ động](https://claude.com/docs/claude-tag/users/when-claude-responds), bạn có thể cho phép Claude phản hồi những tin nhắn đó mà không cần ai phải gắn thẻ (@-mention). Một kênh tập trung vào một mục đích là yếu tố giúp tính năng này trở nên hữu ích: khi kênh chỉ xoay quanh một công việc, Claude có thể phân biệt được tin nhắn nào là việc của mình và tin nhắn nào nên bỏ qua.

- Khi tính năng [trả lời tự động](https://claude.com/docs/claude-tag/users/when-claude-responds) được bật cho kênh, Claude sẽ cân nhắc từng tin nhắn và quyết định xem có nên tham gia hay không.

- Bạn có thể chỉ dẫn cho Claude cách thực hiện bằng cách hướng dẫn trực tiếp trong kênh. Ví dụ: nêu rõ những tin nhắn nào cần trả lời dù không gắn thẻ trực tiếp và những tin nhắn nào cần đứng ngoài.

@Claude hãy ghi nhớ cho kênh này: khi có ai đó đăng tên tài khoản hoặc hỏi về một đầu việc đang mở, hãy trả lời ngay cả khi không ai gắn thẻ bạn. Đừng tham gia vào việc lên lịch và trò chuyện phiếm.

Sao chép prompt

Claude sẽ lưu dòng hướng dẫn này vào phần ghi chú của kênh và [cân nhắc nó khi quyết định có nên trả lời hay không](https://claude.com/docs/claude-tag/users/prompt-library#shape-how-the-channel-works).

## Khi nào việc Claude trả lời không cần gắn thẻ mang lại giá trị

Bạn là người quyết định mức độ chủ động của Claude. Hãy giao cho nó một công việc trong kênh quy định rõ những tin nhắn nào cần tiếp nhận, hoặc đơn giản là bảo nó lên tiếng bất cứ khi nào có thông tin hữu ích. Dưới đây là một vài trường hợp phổ biến:

- **Kênh hỗ trợ hoặc phản hồi:** Khi có câu hỏi gửi đến, Claude sẽ trả lời ngay vì nó đọc được cơ sở tri thức (knowledge base) của kênh. Không cần chờ ai đó gắn thẻ Claude, và người hỏi sẽ nhận được câu trả lời tức thì.

- **Kênh tra cứu hoặc chính sách:** Có người hỏi “quy trình onboarding là gì?” và Claude sẽ trả lời vì nó đọc được tài liệu chính sách. Một lần nữa, không cần gắn thẻ mà câu trả lời vẫn có ngay.

- **Kênh dự án:** Có người hỏi “chúng ta đã quyết định gì về API?” và Claude tìm lại quyết định đó để trả lời. Người khác hỏi tiếp “điều đó ảnh hưởng thế nào đến phần việc mobile?” và Claude tự kết nối các thông tin liên quan, giúp cuộc thảo luận diễn ra nhanh hơn nhờ chủ động đóng góp mà không cần ai yêu cầu.

- **Kênh xử lý sự cố:** Claude đọc các báo cáo gửi về, nhận diện ra một quy luật (pattern) và cảnh báo ngay. Khả năng nhận diện quy luật của Claude hỗ trợ cả nhóm mà không cần ai phải gắn thẻ.

### Giao cho Claude một trách nhiệm thường trực trong kênh

Không chỉ dừng ở việc trả lời từng tin nhắn riêng lẻ, bạn có thể giao cho Claude một công việc hoặc trách nhiệm thường trực. Thay vì chờ ai đó hỏi, Claude sẽ tự mình làm việc hướng tới một mục tiêu lớn hơn. Nó tự quyết định những gì cần làm và hành động xuyên suốt nhiều ngày hoặc nhiều tuần.

Dưới đây là một vài hình thức phổ biến:

- **Công việc điều phối:** Một đợt ra mắt hoặc sự kiện có nhiều thread thảo luận. Claude theo dõi nơi các quyết định được chốt, cập nhật bảng theo dõi (tracker), nhắc nhở người phụ trách khi gần đến hạn và gắn cờ những đầu việc bị trễ.

- **Chịu trách nhiệm về một kết quả:** Một mục tiêu cụ thể bạn muốn đạt được hoặc duy trì, chẳng hạn như giữ hàng đợi xử lý dưới một ngày hoặc hoàn thành quá trình di chuyển dữ liệu cho các chủ sở hữu khi đến gần hạn, đồng thời gắn cờ những đầu việc bị trễ.

- **Chịu trách nhiệm về một kết quả:** Một mục tiêu cụ thể bạn muốn đạt được hoặc duy trì, chẳng hạn như giữ hàng đợi xử lý dưới một ngày hoặc hoàn thành quá trình di chuyển dữ liệu trước cuối quý. Claude theo dõi những yếu tố ảnh hưởng đến mục tiêu đó, tự xử lý những phần nó có thể thúc đẩy, và chuyển đến bạn những phần cần quyết định kèm theo đề xuất.

- **Duy trì tính liên tục khi nhân sự thay đổi:** Những công việc kéo dài nhiều tháng trong khi nhân sự luân chuyển. Claude ghi nhớ những gì đã được quyết định và lý do đằng sau đó, trả lời câu hỏi "chúng ta đã chốt vấn đề này đến đâu rồi", đồng thời chỉ ra khi nào một đề xuất mới mâu thuẫn với quyết định trước đó.

Hãy bắt đầu bằng việc tài liệu hóa quy trình chuẩn của bạn, giao nó cho Claude với chế độ trả lời tự động được bật, và Claude sẽ ngày càng nhạy bén hơn trong quá trình vận hành.

Y@Claude hãy ghi nhớ cho kênh này: từ giờ trở đi, bạn chịu trách nhiệm phân loại các yêu cầu tương tác được đăng[phân loại các yêu cầu tương tác được đăng / theo dõi các cảnh báo được đăng / rà soát bước đầu các hồ sơ nhà cung cấp được đăng / chạy danh sách kiểm tra ra mắt cho mỗi bản phát hành được công bố] tại đây. Với mỗi mục: đối chiếu với hồ sơ tài khoản trong CRM, gắn thẻ người đang trong ca trực tuần này[gắn thẻ người đang trong ca trực tuần này / gắn thẻ trưởng nhóm / gắn thẻ người phụ trách theo quy tắc điều phối], và ghi lại vào bảng theo dõi yêu cầu kèm liên kết đến thread đó. Nếu có điểm gì chưa rõ hoặc bạn chưa chắc chắn, hãy hỏi một câu làm rõ trong thread rồi gắn thẻ[hỏi một câu làm rõ trong thread rồi gắn thẻ / gắn thẻ] .

Các phần gạch chân là phần bạn có thể tùy chỉnh.Sao chép tin nhắn

Claude sẽ lưu công việc này vào phần ghi chú của kênh. Khi mọi thứ đã hoạt động đúng như ý bạn, hãy thêm nó vào phần hướng dẫn của kênh thông qua liên kết Configure. Hướng dẫn (instructions) có độ ưu tiên cao hơn bộ nhớ ([bài 6](/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)).

Khóa học [Xây dựng đội ngũ Người-Agent hiệu quả](/courses/building-effective-human-agent-teams/what-a-strong-team-looks-like) trình bày cách việc phân công vai trò rõ ràng cho con người và cho Claude ảnh hưởng đến kết quả như thế nào, cũng như cách phối hợp quản lý quá trình bàn giao như thế này trong nhóm. Khi ủy quyền ở mức độ này, bạn nên cân nhắc kỹ cách viết hướng dẫn và phạm vi mà Claude nên phụ trách (bài [9](/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with) và bài [10](/courses/introduction-to-claude-tag/expand-what-claude-owns)).

## Bật hoặc tắt chế độ trả lời không cần gắn thẻ

Nếu kênh trở nên quá ồn ào, trước tiên hãy thử điều chỉnh hướng dẫn cho Claude với chỉ dẫn cụ thể hơn. Sau đó:

- **Tắt chế độ này:** `@Claude chỉ trả lời khi có ai đó gắn thẻ @ bạn.`

- **Tinh chỉnh phạm vi Claude phản hồi:** `@Claude hãy trả lời các câu hỏi về quyết định của nhóm và công việc chúng ta đang làm. Bỏ qua các nội dung về lên lịch.`

- **Tạm im lặng trong một thread:** `@Claude chỉ trả lời khi tôi gắn thẻ @ bạn.` (gửi trong chính thread đó)

Lệnh đầu tiên thay đổi [cài đặt Tự động phản hồi (Respond automatically)](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off) của kênh cho tất cả mọi người, còn lệnh thứ hai tinh chỉnh hành vi thông qua ghi chú của kênh. Claude sẽ xác nhận thay đổi này. Nếu tổ chức của bạn giới hạn quyền thay đổi cài đặt kênh, hãy nhờ người quản lý Claude Tag của kênh thực hiện. Cài đặt tương tự cũng nằm trong phần cài đặt của kênh, và lệnh [!mute](https://claude.com/docs/claude-tag/users/commands) trong một thread sẽ chỉ tắt tiếng riêng thread đó (`!unmute` sẽ đảo ngược lại).

Để tìm hiểu thêm, hãy xem mục [bật hoặc tắt trả lời tự động](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off).

## Thực hành

Tinh chỉnh khả năng trả lời chủ động của Claude

Claude đã được thêm vào kênh #support-oncall từ hôm qua với chế độ trả lời tự động đang bật. Đây là buổi sáng đầu tiên của nó. Nhóm muốn giữ chế độ trả lời tự động và tinh chỉnh ba điểm. Với từng tin nhắn một: hãy xem Claude đã làm gì và chọn cách bạn sẽ xử lý. Các lựa chọn của bạn sẽ tạo thành tin nhắn giao việc cho Claude tại kênh này.

1 / 3

MMaya9:02 · #support-oncallQuy trình chuyển cấp (escalation) cho sự cố P1 ngoài giờ làm việc là gì?

Không có phản hồi.

Claude đã không phản hồi một câu hỏi mà nhóm muốn nó trả lời.

Gắn thẻ Claude bên dưới tin nhắn của MayaBảo Claude rằng các câu hỏi về trực chiến (on-call) và chuyển cấp tại đây là việc của nó, kèm theo đường dẫn runbookTắt rồi bật lại chế độ trả lời tự động

Tin nhắn tiếp theo

Công việc của Claude trong kênh này, theo cách bạn đang thiết lập

Y@Claude hãy ghi nhớ cho kênh này:

Chưa có gì.

## Thử áp dụng

### Cho một kênh biết những gì đáng để trả lời

Trong một kênh mà Claude đã được giao việc bằng văn bản, hoặc một kênh chỉ có bạn và Claude · 10 phút

- Viết dòng hướng dẫn: những tin nhắn nào cần trả lời dù không gắn thẻ, và những nội dung nào cần đứng ngoài.

- Gửi nội dung đó dưới dạng `@Claude hãy ghi nhớ cho kênh này: …`.

- Đăng một tin nhắn không gắn thẻ thuộc phạm vi hướng dẫn và một tin nhắn nằm ngoài phạm vi đó, rồi xem Claude trả lời tin nhắn nào.

**Hoàn thành khi:** Câu trả lời không cần gắn thẻ tiếp theo của Claude khớp với quy tắc bạn đã đặt ra.

## Trước khi tiếp tục

**Điểm cốt lõi:** Một kênh tập trung vào một công việc sẽ tạo nên một chuyên gia hữu ích, và một chuyên gia có thể chủ động tham gia mà không cần phải gắn thẻ.

**Sau khi thực hành:** Bạn sẽ giao cho Claude một dòng quy tắc về những gì đáng để trả lời trong kênh, và thấy được một phản hồi không cần gắn thẻ phù hợp với quy tắc đó.
