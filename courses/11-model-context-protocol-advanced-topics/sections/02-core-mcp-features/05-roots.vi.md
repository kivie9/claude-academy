# 2.5 — Roots (Thư mục gốc)

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 2:** Các tính năng cốt lõi của MCP
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/roots
- **Bản tiếng Anh gốc:** [`05-roots.en.md`](./05-roots.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Bản sửa đổi ngày 2026-07-28 của đặc tả MCP đã ngừng khuyến nghị (deprecate) tính năng roots. Tuy nhiên, chúng vẫn hoạt động trên phiên bản 1 của MCP Python SDK — phiên bản được sử dụng trong khóa học này.

Roots (thư mục gốc) là một cơ chế để cấp quyền cho các MCP server truy cập vào những file và thư mục cụ thể trên máy cục bộ của bạn. Bạn có thể hình dung đây như một hệ thống phân quyền nói rằng "Này MCP server, bạn được phép truy cập các file này" — nhưng tác dụng của chúng còn vượt xa việc chỉ cấp quyền.

## Vấn đề mà Roots giải quyết

Nếu không có roots, bạn sẽ gặp phải một vấn đề phổ biến. Hãy tưởng tượng bạn có một MCP server chứa công cụ chuyển đổi video nhận vào một đường dẫn file và chuyển đổi định dạng MP4 sang MOV.

Khi người dùng yêu cầu Claude "chuyển đổi biking.mp4 sang định dạng mov", Claude sẽ gọi công cụ đó chỉ với tên file. Nhưng vấn đề nằm ở đây: Claude không có cách nào để tìm kiếm xuyên suốt toàn bộ hệ thống file của bạn nhằm xác định xem file đó thực sự nằm ở đâu.

Hệ thống file của bạn có thể khá phức tạp với nhiều file nằm rải rác ở các thư mục khác nhau. Người dùng biết file biking.mp4 nằm trong thư mục Movies của họ, nhưng Claude lại không có ngữ cảnh đó.

Bạn có thể giải quyết vấn đề này bằng cách yêu cầu người dùng luôn phải cung cấp đường dẫn đầy đủ, nhưng cách đó không thân thiện với người dùng chút nào. Chẳng ai muốn phải gõ toàn bộ đường dẫn file mỗi lần sử dụng cả.

## Cách Roots hoạt động trong thực tế

Dưới đây là cách quy trình làm việc thay đổi khi có roots:

- Người dùng yêu cầu chuyển đổi một file video

- Claude gọi `list_roots` để xem những thư mục nào nó có thể truy cập

- Claude gọi `read_dir` trên các thư mục được phép truy cập để tìm file

- Sau khi tìm thấy, Claude gọi công cụ chuyển đổi với đường dẫn đầy đủ

Quá trình này diễn ra hoàn toàn tự động — người dùng vẫn có thể chỉ cần nói "chuyển đổi biking.mp4" mà không cần cung cấp đường dẫn đầy đủ.

## Bảo mật và giới hạn truy cập

Roots cũng tăng cường bảo mật bằng cách giới hạn quyền truy cập. Nếu bạn chỉ cấp quyền cho thư mục Desktop, MCP server sẽ không thể truy cập các file ở những vị trí khác như Documents hay Downloads.

Khi Claude cố gắng truy cập một file nằm ngoài các roots đã được phê duyệt, nó sẽ nhận được thông báo lỗi và có thể báo cho người dùng biết rằng không thể truy cập file đó với cấu hình server hiện tại.

## Chi tiết triển khai

MCP SDK không tự động thực thi các giới hạn về root — bạn cần tự triển khai cơ chế này. Một mẫu thiết kế (pattern) phổ biến là tạo một hàm hỗ trợ như `is_path_allowed()` với các bước:

- Nhận vào đường dẫn file được yêu cầu

- Lấy danh sách các roots đã được phê duyệt

- Kiểm tra xem đường dẫn được yêu cầu có nằm trong một trong các roots đó hay không

- Trả về giá trị true/false cho biết có được phép truy cập hay không

Sau đó, bạn gọi hàm này trong bất kỳ tool nào có truy cập file hoặc thư mục trước khi thực hiện thao tác file thực tế.

## Những lợi ích chính

- **Thân thiện với người dùng** - Người dùng không cần phải cung cấp đường dẫn file đầy đủ

- **Tìm kiếm tập trung** - Claude chỉ tìm trong các thư mục đã được phê duyệt, giúp việc tìm kiếm file nhanh hơn

- **Bảo mật** - Ngăn chặn việc vô tình truy cập vào các file nhạy cảm nằm ngoài phạm vi được phê duyệt

- **Linh hoạt** - Bạn có thể cung cấp roots thông qua các tool hoặc đưa trực tiếp vào trong prompt

Roots giúp các MCP server vừa mạnh mẽ hơn vừa an toàn hơn bằng cách cung cấp cho Claude ngữ cảnh cần thiết để tìm file, đồng thời duy trì ranh giới rõ ràng về những gì nó có thể truy cập.
