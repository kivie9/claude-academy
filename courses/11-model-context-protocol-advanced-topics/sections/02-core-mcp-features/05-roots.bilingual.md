# 2.5 — Roots
**Tiêu đề (VI):** Roots (Thư mục gốc)
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 2:** Core MCP features
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/roots
- **Bản tiếng Anh nguyên gốc:** [`05-roots.en.md`](./05-roots.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> The 2026-07-28 revision of the MCP specification deprecates roots. They still work on version 1 of the MCP Python SDK, which this course uses.

**Bản dịch ghi chú cập nhật (VI):** Bản sửa đổi ngày 2026-07-28 của đặc tả MCP đã ngừng khuyến nghị (deprecate) tính năng roots. Tuy nhiên, chúng vẫn hoạt động trên phiên bản 1 của MCP Python SDK — phiên bản được sử dụng trong khóa học này.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Roots are a way to grant MCP servers access to specific files and folders on your local machine. Think of them as a permission system that says "Hey, MCP server, you can access these files" - but they do much more than just grant permission.

**VI:** Roots (thư mục gốc) là một cơ chế để cấp quyền cho các MCP server truy cập vào những file và thư mục cụ thể trên máy cục bộ của bạn. Bạn có thể hình dung đây như một hệ thống phân quyền nói rằng "Này MCP server, bạn được phép truy cập các file này" — nhưng tác dụng của chúng còn vượt xa việc chỉ cấp quyền.

## The Problem Roots Solve
## Vấn đề mà Roots giải quyết

> **EN:**
> Without roots, you'd run into a common issue. Imagine you have an MCP server with a video conversion tool that takes a file path and converts an MP4 to MOV format.

**VI:** Nếu không có roots, bạn sẽ gặp phải một vấn đề phổ biến. Hãy tưởng tượng bạn có một MCP server chứa công cụ chuyển đổi video nhận vào một đường dẫn file và chuyển đổi định dạng MP4 sang MOV.

> **EN:**
> When a user asks Claude to "convert biking.mp4 to mov format", Claude would call the tool with just the filename. But here's the problem - Claude has no way to search through your entire file system to find where that file actually lives.

**VI:** Khi người dùng yêu cầu Claude "chuyển đổi biking.mp4 sang định dạng mov", Claude sẽ gọi công cụ đó chỉ với tên file. Nhưng vấn đề nằm ở đây: Claude không có cách nào để tìm kiếm xuyên suốt toàn bộ hệ thống file của bạn nhằm xác định xem file đó thực sự nằm ở đâu.

> **EN:**
> Your file system might be complex with files scattered across different directories. The user knows the biking.mp4 file is in their Movies folder, but Claude doesn't have that context.

**VI:** Hệ thống file của bạn có thể khá phức tạp với nhiều file nằm rải rác ở các thư mục khác nhau. Người dùng biết file biking.mp4 nằm trong thư mục Movies của họ, nhưng Claude lại không có ngữ cảnh đó.

> **EN:**
> You could solve this by requiring users to always provide full paths, but that's not very user-friendly. Nobody wants to type out complete file paths every time.

**VI:** Bạn có thể giải quyết vấn đề này bằng cách yêu cầu người dùng luôn phải cung cấp đường dẫn đầy đủ, nhưng cách đó không thân thiện với người dùng chút nào. Chẳng ai muốn phải gõ toàn bộ đường dẫn file mỗi lần sử dụng cả.

## Roots in Action
## Cách Roots hoạt động trong thực tế

> **EN:**
> Here's how the workflow changes with roots:

**VI:** Dưới đây là cách quy trình làm việc thay đổi khi có roots:

> **EN:**
> - User asks to convert a video file

**VI:** - Người dùng yêu cầu chuyển đổi một file video

> **EN:**
> - Claude calls `list_roots` to see what directories it can access

**VI:** - Claude gọi `list_roots` để xem những thư mục nào nó có thể truy cập

> **EN:**
> - Claude calls `read_dir` on accessible directories to find the file

**VI:** - Claude gọi `read_dir` trên các thư mục được phép truy cập để tìm file

> **EN:**
> - Once found, Claude calls the conversion tool with the full path

**VI:** - Sau khi tìm thấy, Claude gọi công cụ chuyển đổi với đường dẫn đầy đủ

> **EN:**
> This happens automatically - users can still just say "convert biking.mp4" without providing full paths.

**VI:** Quá trình này diễn ra hoàn toàn tự động — người dùng vẫn có thể chỉ cần nói "chuyển đổi biking.mp4" mà không cần cung cấp đường dẫn đầy đủ.

## Security and Boundaries
## Bảo mật và giới hạn truy cập

> **EN:**
> Roots also provide security by limiting access. If you only grant access to your Desktop folder, the MCP server cannot access files in other locations like Documents or Downloads.

**VI:** Roots cũng tăng cường bảo mật bằng cách giới hạn quyền truy cập. Nếu bạn chỉ cấp quyền cho thư mục Desktop, MCP server sẽ không thể truy cập các file ở những vị trí khác như Documents hay Downloads.

> **EN:**
> When Claude tries to access a file outside the approved roots, it gets an error and can inform the user that the file isn't accessible from the current server configuration.

**VI:** Khi Claude cố gắng truy cập một file nằm ngoài các roots đã được phê duyệt, nó sẽ nhận được thông báo lỗi và có thể báo cho người dùng biết rằng không thể truy cập file đó với cấu hình server hiện tại.

## Implementation Details
## Chi tiết triển khai

> **EN:**
> The MCP SDK doesn't automatically enforce root restrictions - you need to implement this yourself. A typical pattern is to create a helper function like `is_path_allowed()` that:

**VI:** MCP SDK không tự động thực thi các giới hạn về root — bạn cần tự triển khai cơ chế này. Một mẫu thiết kế (pattern) phổ biến là tạo một hàm hỗ trợ như `is_path_allowed()` với các bước:

> **EN:**
> - Takes a requested file path

**VI:** - Nhận vào đường dẫn file được yêu cầu

> **EN:**
> - Gets the list of approved roots

**VI:** - Lấy danh sách các roots đã được phê duyệt

> **EN:**
> - Checks if the requested path falls within one of those roots

**VI:** - Kiểm tra xem đường dẫn được yêu cầu có nằm trong một trong các roots đó hay không

> **EN:**
> - Returns true/false for access permission

**VI:** - Trả về giá trị true/false cho biết có được phép truy cập hay không

> **EN:**
> You then call this function in any tool that accesses files or directories before performing the actual file operation.

**VI:** Sau đó, bạn gọi hàm này trong bất kỳ tool nào có truy cập file hoặc thư mục trước khi thực hiện thao tác file thực tế.

## Key Benefits
## Những lợi ích chính

> **EN:**
> - **User-friendly** - Users don't need to provide full file paths

**VI:** - **Thân thiện với người dùng** - Người dùng không cần phải cung cấp đường dẫn file đầy đủ

> **EN:**
> - **Focused search** - Claude only looks in approved directories, making file discovery faster

**VI:** - **Tìm kiếm tập trung** - Claude chỉ tìm trong các thư mục đã được phê duyệt, giúp việc tìm kiếm file nhanh hơn

> **EN:**
> - **Security** - Prevents accidental access to sensitive files outside approved areas

**VI:** - **Bảo mật** - Ngăn chặn việc vô tình truy cập vào các file nhạy cảm nằm ngoài phạm vi được phê duyệt

> **EN:**
> - **Flexibility** - You can provide roots through tools or inject them directly into prompts

**VI:** - **Linh hoạt** - Bạn có thể cung cấp roots thông qua các tool hoặc đưa trực tiếp vào trong prompt

> **EN:**
> Roots make MCP servers both more powerful and more secure by giving Claude the context it needs to find files while maintaining clear boundaries around what it can access.

**VI:** Roots giúp các MCP server vừa mạnh mẽ hơn vừa an toàn hơn bằng cách cung cấp cho Claude ngữ cảnh cần thiết để tìm file, đồng thời duy trì ranh giới rõ ràng về những gì nó có thể truy cập.
