# 7.1 — Cách các quyết định liên kết với nhau

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 7:** Lộ trình triển khai của bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488172
- **Bản tiếng Anh gốc:** [`01-how-the-decisions-connect.en.md`](./01-how-the-decisions-connect.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 7 phút*

Sau bài học này, bạn sẽ có thể:

- Xem xét lại mối liên hệ giữa năm quyết định của bạn với mục tiêu triển khai (rollout objective)

- Dự đoán cách một thay đổi ở một thiết lập sẽ tạo hiệu ứng dây chuyền sang các quyết định khác

- Biến tài liệu đồng hành đã hoàn thiện của bạn thành kế hoạch triển khai để trình bày với các bên liên quan tại buổi khởi động (kickoff)

Đến lúc này, hẳn bạn đã có trong tay những quyết định cụ thể cho việc triển khai Claude Enterprise: chúng đã được chốt, hoặc đã được tổng hợp và gửi tới người phụ trách. Bài học này giúp bạn đặt các quyết định của mình cạnh phương án của Pluto, cân nhắc xem việc thay đổi bất kỳ quyết định nào sẽ kéo theo điều gì, và nhìn lại cách các lựa chọn cho một bộ phận chịu sự quản lý chặt chẽ (regulated function) gắn kết với nhau thành một thể thống nhất.

## Năm câu trả lời của bạn

Nếu bạn còn nhớ, mục tiêu của Pluto từ Bài học 1 là đưa mọi đơn vị kinh doanh vào sử dụng Claude trong công việc hằng ngày vào cuối quý — đo lường bằng số người dùng hoạt động hằng tuần ở từng đơn vị — mà không phát sinh bất kỳ sự cố leo thang bảo mật (security escalation) nào từ Payments & Trust. Cột bên phải (“Liên hệ với mục tiêu”) đối chiếu từng câu trả lời của Pluto với mục tiêu này.

Hãy mở tài liệu đồng hành của bạn và rà soát lại phần ghi chép cho từng quyết định khi đọc hết bảng dưới đây. Bảng này phản ánh đúng bản ghi quyết định trong tài liệu đồng hành, với các câu trả lời của Pluto được điền sẵn để bạn đối chiếu.

| Quyết định | Câu trả lời của Pluto | Liên hệ với mục tiêu |\n| --- | --- | --- |\n| 1 · Cấu trúc & Danh tính (Structure & Identity) Bài học 4 và 5 | • Một organization (tổ chức) duy nhất• Các nhóm (group) bám sát sơ đồ tổ chức, cộng thêm một nhóm Engineering liên đơn vị• Một nhóm `payments-eng` tách riêng | Một organization duy nhất giúp giữ cả năm đơn vị trong cùng một đợt triển khai và dùng chung một hạn mức sử dụng; nhóm `payments-eng` giúp cô lập thiết lập của bộ phận chịu quy định chặt chẽ mà không cần tạo thêm organization thứ hai. |\n| 2 · Quyền truy cập (Access) Bài học 6 và 7 | • Claude chat và Claude Cowork cho mọi nhóm• Triển khai Claude Code cho Engineering và Platform trước (`payments-eng` chờ đến khi có báo cáo giám sát)• Connectors phân quyền theo từng nhóm, chỉ cho phép đọc (read-only) đối với `payments-eng` | Việc mở Claude chat và Claude Cowork ở mọi nơi giúp đưa Claude vào công việc hằng ngày của từng đơn vị; tạm giữ Claude Code và các connector có quyền ghi đối với `payments-eng` giúp bảo vệ yêu cầu không để xảy ra sự cố leo thang bảo mật mà không ảnh hưởng đáng kể đến tỷ lệ tiếp nhận. |\n| 3 · Quản trị (Governance) Bài học 8 | • Tự do xây dựng, chia sẻ có xét duyệt cho đa số các nhóm• Phê duyệt trước (approve-first) cho Payments & Trust | Cho phép tự do xây dựng giúp bốn đơn vị thông thường lan tỏa những giải pháp hiệu quả; quy trình phê duyệt trước ngăn các tùy chỉnh của Payments & Trust trở thành nguồn gây sự cố leo thang bảo mật. |\n| 4 · Chi phí (Spend) Bài học 9 và 10 | • Giới hạn trần toàn organization• Hạn mức theo nhóm được định cỡ theo mức sử dụng thông thường• Ngoại lệ theo từng thành viên cho một số kỹ sư Platform có mức dùng cao hơn hẳn nhóm, áp dụng sau lần rà soát mức sử dụng đầu tiên• Một model mặc định ở tầm trung• Rà soát hằng tháng đối với hạn mức chi tiêu và các yêu cầu tăng hạn mức | Hạn mức chi tiêu định cỡ theo mức dùng thông thường giúp thành viên tiếp tục làm việc mà không bị ngắt quãng, nhờ đó việc tiếp nhận không bị bóp nghẹt; việc rà soát hằng tháng giúp điều chỉnh các thiết lập chứ không chỉ tăng hạn mức khi chi phí leo thang. |\n| 5 · Khả năng giám sát (Visibility) Bài học 11 và 12 | • Đưa Compliance API vào quy trình rà soát bảo mật hiện có• Gửi telemetry tới hệ thống observability (giám sát hệ thống)• Thiết lập thời gian lưu trữ (retention) toàn organization theo khung thời gian ngắn hơn mà Payments & Trust yêu cầu• Theo dõi mức độ tiếp nhận theo từng nhóm | Hệ thống ghi nhận được bật trước khi thành viên tham gia, nhờ vậy khi Payments & Trust có câu hỏi sẽ có ngay bằng chứng đối chiếu thay vì biến thành sự cố leo thang; việc theo dõi theo từng nhóm cho thấy mọi đơn vị có đang đi đúng tiến độ vào cuối quý hay không. |

Ở những điểm câu trả lời của bạn khác với Pluto, đó chính là nơi đặc thù của tổ chức bạn thể hiện rõ: hãy đối chiếu sự khác biệt đó ngược lại với mục tiêu triển khai bạn đã viết ở Bài học 1. Nếu bạn thấy khó giải thích cho một quyết định nào đó, bạn nên xem xét lại trước khi chia sẻ với các bên liên quan.

## Dự đoán hiệu ứng dây chuyền

Cấu trúc đi trước, các quyết định khác gắn thiết lập của chúng vào các nhóm do cấu trúc định nghĩa, còn Khả năng giám sát thì đọc dữ liệu xuyên suốt toàn bộ hệ thống. Giờ đây khi bạn đã hiểu từng thiết lập, bản đồ quyết định còn có công dụng thứ hai: dự đoán những gì ở tầng dưới sẽ thay đổi khi bạn chỉnh sửa một thiết lập.

Chẳng hạn tại Pluto, nếu thêm một nhóm mới, nhóm đó cần được cấp quyền giao diện (surface grant - Bài học 6), phạm vi connector (Bài học 7), hạn mức chi tiêu (Bài học 9) và bộ lọc trên dashboard (Bài học 12) trước khi bất kỳ ai trong nhóm bắt đầu sử dụng chính thức.

Tiện ích tương tác bên dưới chạy một thay đổi qua bản đồ quyết định và hiển thị những gì thay đổi ở tuyến sau, từ điểm khởi phát đến những phần bị tác động.

**Chọn một thay đổi**, mỗi quyết định một lựa chọn. Bản đồ sẽ đánh dấu điểm khởi phát và từng quyết định chịu tác động lan tỏa.

** 1 Chuyển một thành viên từ B2B sang payments-eng 2 Thêm một connector có công cụ ghi cho B2B 3 Nới lỏng cơ chế quản trị: từ được duyệt sang mở hoàn toàn 4 Hạ hạn mức của nhóm Engineering 5 Bật Compliance API

1 Cấu trúc & Danh tính

Các nhóm và thành viên trong từng nhóm

Bắt đầu tại đây Nhóm của họ thay đổi, và vai trò của họ cũng thay đổi theo.

2 Quyền truy cập

Các giao diện và connectors

Lan tỏa tới đây Các giao diện và connectors của họ chuyển sang cấu hình của payments-eng: connectors chỉ đọc, tạm giữ Claude Code.

3 Quản trị

Cơ chế tùy chỉnh

Lan tỏa tới đây Giờ đây họ xây dựng dưới cơ chế phê duyệt trước của payments-eng.

4 Chi phí

Hạn mức và ngoại lệ

Lan tỏa tới đây Họ kế thừa hạn mức theo từng thành viên của payments-eng, thay vì của B2B.

5 Khả năng giám sát

Báo cáo, kiểm toán (audit), lưu trữ

Lan tỏa tới đây Nhật ký kiểm toán ghi lại việc chuyển nhóm và từng thiết lập đã thay đổi theo.

Ảnh hưởng 5** trên 5 bắt đầu lan tỏa tới Phạm vi tác động rộng nhất: một thay đổi ở gốc kéo theo mọi thiết lập gắn với nhóm đó.

## Các bộ phận chịu quản lý chặt chẽ: một chính sách thống nhất, không phải năm ngoại lệ rời rạc

Nếu tổ chức bạn có một bộ phận chịu sự quản lý chặt chẽ, phần này là bước kiểm tra xem năm câu trả lời của bộ phận đó có hợp thành một chính sách thống nhất thay vì năm ngoại lệ tách rời hay không; Payments & Trust của Pluto chính là ví dụ minh họa cụ thể.

- **Cấu trúc**: các thành viên thuộc bộ phận này nằm trong nhóm riêng của họ, nhờ đó quy tắc hợp nhất (union rule) không cấp cho họ quyền nào rộng hơn vai trò của chính nhóm họ (Bài học 5).

- **Quyền truy cập**: có cùng các giao diện như các nhóm lân cận, nhưng tạm giữ Claude Code cho đến khi hệ thống báo cáo giám sát đi vào hoạt động (Bài học 6), và các connector chỉ có quyền đọc (Bài học 7).

- **Quản trị**: phê duyệt trước, trong khi phần còn lại của Pluto được tự do xây dựng và chia sẻ nội bộ nhóm, chỉ cần người xét duyệt cho những gì chia sẻ ra ngoài nhóm (Bài học 8).

- **Chi phí**: hạn mức nhóm được định cỡ như mọi nhóm khác, nhưng mọi yêu cầu tăng hạn mức đều được rà soát trước khi phê duyệt (Bài học 9).

- **Khả năng giám sát**: chính bộ phận này là lý do khung thời gian lưu trữ toàn organization của Pluto được đặt ở mức ngắn hơn, với Compliance API được bật và có người phụ trách đọc dữ liệu được chỉ định rõ trong quy trình rà soát bảo mật (Bài học 11).

Hãy đọc lại những mục đó trong tài liệu đồng hành của bạn như một bộ hoàn chỉnh. Một nhóm được vận hành xuyên suốt bằng hệ thống thông thường, không cần cơ chế đặc biệt nào: đó là lý do bộ thiết lập này đứng vững. Nếu toàn bộ tổ chức của bạn đều chịu quản lý chặt chẽ, bộ thiết lập đó chính là mức chuẩn (baseline) của bạn.

## Tài nguyên thiết lập

Khi một quyết định cần được rà soát lại trước buổi khởi động, bài viết hướng dẫn phía sau từng thiết lập trong khóa học này đều nằm trong một trong hai bộ tài liệu sau.

- **[Các gói Team và Enterprise](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans)**: trọn bộ bài viết quản trị cho gói Team và Enterprise, để bạn đọc lại chi tiết về từng quyết định.

- **[Quản lý dành cho quản trị viên](https://support.claude.com/en/collections/9811449-admin-management)**: các bài viết hướng dẫn thực hiện phía sau những thiết lập bạn vừa rà soát.

## Hoạt động trong bài học

Ba bước nữa sẽ biến tài liệu đồng hành của bạn thành kế hoạch triển khai để mang tới buổi khởi động cùng các bên liên quan.

- **Rà soát các thiết lập khó hoàn tác:** xác nhận từng mục trong bốn thiết lập (xác nhận quyền sở hữu tên miền, số lượng organization, ánh xạ nhóm, thời gian lưu trữ) trên danh sách kiểm tra Bài học 13 của tài liệu đồng hành đã được quyết định xong, hoặc đang nằm trên bàn người phụ trách kèm thời hạn chốt.

- **Đóng các đầu mục còn bỏ ngỏ:** với mỗi quyết định vẫn đang mở, hãy ghi rõ điều gì đang cản trở, cần làm gì để tháo gỡ và thời hạn chốt quyết định. Chỉ có tên người phụ trách thôi chưa phải là kế hoạch; một đầu mục bỏ ngỏ thiếu những thông tin này chính là nơi quá trình triển khai bị chững lại.

- **Sắp xếp trình tự kế hoạch:** tài liệu đồng hành đã liệt kê thứ tự thực hiện (cấu trúc, rồi đến quyền truy cập, quản trị, chi phí, bật khả năng giám sát, rồi mới đưa từng nhóm vào vận hành chính thức); hãy gán người phụ trách và ngày bắt đầu cho từng bước.

→ Ghi lại nội dung này vào tài liệu đồng hành thực hành, mục Bài học 13.

## Tải xuống

- ### Tài liệu đồng hành (Word)\n Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền qua từng bài học.

[Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu đồng hành (PDF)\n Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp.

[Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Bài học cuối cùng sẽ đề cập đến những gì diễn ra khi một giao diện mới xuất hiện: câu trả lời nào của bạn được giữ nguyên như cũ, và quyết định nào bạn sẽ cần rà soát lại từ đầu.
