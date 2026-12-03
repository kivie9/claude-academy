# 1.4 — Skills so với các tính năng khác của Claude Code

- **Khóa học:** Giới thiệu về agent skills · **Chương 1:** Giới thiệu về agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/skills-vs-other-claude-code-features
- **Bản tiếng Anh gốc:** [`04-skills-vs-other-claude-code-features.en.md`](./04-skills-vs-other-claude-code-features.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 6 phút*

Sau bài học này, bạn sẽ có thể:

- So sánh skills với CLAUDE.md, subagents, hooks và MCP servers

- Chọn đúng tính năng tùy chỉnh của Claude Code cho từng tình huống sử dụng

- Thiết kế cấu hình bổ trợ kết hợp nhiều tính năng một cách hiệu quả

## Skills so với các tính năng khác của Claude Code

Claude Code cung cấp nhiều tùy chọn tùy chỉnh, và việc chọn nhầm tùy chọn có thể dẫn đến sự phức tạp không cần thiết. Video này sẽ phân tích khi nào nên dùng skills thay vì CLAUDE.md, subagents, hooks và MCP servers. Bạn sẽ nắm được những điểm khác biệt cốt lõi giữa từng tùy chọn và cách chúng bổ trợ cho nhau trong một quy trình phát triển điển hình.

## Điểm chính cần nhớ

- **CLAUDE.md** được nạp vào mọi cuộc hội thoại và phù hợp nhất cho các tiêu chuẩn dự án luôn được áp dụng. **Skills** chỉ được nạp khi cần và phù hợp nhất cho kiến thức chuyên môn theo từng tác vụ

- **Subagents** chạy trong các ngữ cảnh thực thi tách biệt — hãy dùng chúng cho các công việc được ủy quyền. **Skills** bổ sung kiến thức trực tiếp vào cuộc hội thoại hiện tại của bạn

- **Hooks** hoạt động theo sự kiện (kích hoạt khi lưu file, thực hiện tool call). **Skills** hoạt động theo yêu cầu (kích hoạt dựa trên nội dung bạn đang hỏi)

- **MCP servers** cung cấp các công cụ và tích hợp bên ngoài — hoàn toàn thuộc một nhóm khác biệt so với skills

- Mỗi tính năng đảm nhận thế mạnh riêng — hãy **kết hợp chúng** thay vì cố nhồi nhét mọi thứ vào một cách tiếp cận duy nhất

Claude Code cung cấp nhiều tùy chọn tùy chỉnh: Skills, CLAUDE.md, subagents, hooks và MCP servers. Mỗi tính năng giải quyết một bài toán khác nhau, và việc biết khi nào nên dùng tính năng nào sẽ giúp bạn tránh xây dựng sai hướng. Hãy cùng phân tích chi tiết từng loại.

## CLAUDE.md so với Skills

CLAUDE.md luôn được nạp vào mọi cuộc hội thoại. Nếu bạn muốn Claude sử dụng chế độ TypeScript strict mode trong dự án của mình, hãy đưa quy định đó vào file CLAUDE.md.

Skills được nạp theo nhu cầu. Khi Claude khớp một yêu cầu với một skill, các chỉ dẫn của skill đó mới được đưa vào cuộc hội thoại. Danh sách kiểm tra review PR của bạn không cần phải nằm sẵn trong ngữ cảnh khi bạn đang viết code mới — nó chỉ kích hoạt khi bạn yêu cầu review.

![](https://academy.claude.com/assets/media/5b601bf3261dea9cac381a074d1319512d2a169f1b45d847197a86fab9c106f6.png)

**Dùng CLAUDE.md cho:**

- Các tiêu chuẩn toàn dự án luôn được áp dụng

- Các ràng buộc như "không bao giờ chỉnh sửa database schema"

- Lựa chọn framework ưu tiên và quy chuẩn viết code (coding style)

**Dùng Skills cho:**

- Kiến thức chuyên môn theo từng tác vụ

- Kiến thức chỉ liên quan ở một số thời điểm nhất định

- Các quy trình chi tiết có thể gây rối nếu xuất hiện trong mọi cuộc hội thoại

## Skills so với Subagents

Skills bổ sung kiến thức vào cuộc hội thoại hiện tại của bạn. Khi một skill kích hoạt, các chỉ dẫn của nó sẽ nhập vào ngữ cảnh đang có.

Subagents chạy trong một ngữ cảnh tách biệt. Chúng nhận một tác vụ, xử lý độc lập và trả về kết quả, hoàn toàn tách rời khỏi cuộc hội thoại chính.

**Dùng Subagents khi:**

- Bạn muốn ủy quyền một tác vụ cho một ngữ cảnh thực thi tách biệt

- Bạn cần quyền truy cập công cụ khác với cuộc hội thoại chính

- Bạn muốn tách biệt giữa công việc được ủy quyền và ngữ cảnh chính của mình

**Dùng Skills khi:**

- Bạn muốn bổ sung kiến thức cho Claude để phục vụ tác vụ hiện tại

- Kiến thức chuyên môn đó cần được áp dụng xuyên suốt cuộc hội thoại

## Skills so với Hooks

Hooks kích hoạt theo sự kiện. Một hook có thể chạy linter mỗi khi Claude lưu file, hoặc kiểm tra tính hợp lệ của dữ liệu đầu vào trước một số tool call nhất định. Chúng hoạt động theo cơ chế hướng sự kiện (event-driven).

Skills hoạt động theo yêu cầu (request-driven). Chúng kích hoạt dựa trên nội dung bạn đang yêu cầu.

**Dùng Hooks cho:**

- Các thao tác cần chạy mỗi khi lưu file

- Kiểm tra tính hợp lệ trước các tool call cụ thể

- Các tác vụ tự động đi kèm sau những hành động của Claude

**Dùng Skills cho:**

- Kiến thức định hướng cách Claude xử lý yêu cầu

- Các hướng dẫn tác động đến quá trình suy luận của Claude

## Kết hợp tất cả lại với nhau

Một cấu hình điển hình có thể bao gồm:

- **CLAUDE.md** — các tiêu chuẩn dự án luôn được áp dụng

- **Skills** — kiến thức chuyên môn theo từng tác vụ được nạp khi cần

- **Hooks** — các thao tác tự động được kích hoạt bởi sự kiện

- **Subagents** — các ngữ cảnh thực thi tách biệt cho công việc được ủy quyền

- **MCP servers** — các công cụ và tích hợp bên ngoài

Mỗi tính năng đảm nhận thế mạnh riêng. Đừng cố ép mọi thứ vào skills khi có một tùy chọn khác phù hợp hơn — và bạn hoàn toàn có thể sử dụng nhiều tính năng cùng lúc. Skills cung cấp kiến thức chuyên môn tự động theo từng tác vụ, CLAUDE.md dành cho các chỉ dẫn luôn bật, subagents chạy trong các ngữ cảnh tách biệt, hooks kích hoạt theo sự kiện, còn MCP cung cấp các công cụ bên ngoài.

Hãy dùng skills khi bạn có những kiến thức mà Claude cần tự động áp dụng mỗi khi chủ đề liên quan xuất hiện, đồng thời kết hợp chúng với các tính năng khác để tùy chỉnh toàn diện.

## Chiêm nghiệm sau bài học

- Hãy xem lại file CLAUDE.md hiện tại của bạn. Có nội dung nào trong đó sẽ hiệu quả hơn nếu chuyển thành một skill (chỉ nạp khi liên quan) không?

- Hãy nghĩ về quy trình phát triển phần mềm của nhóm bạn. Sự kết hợp nào giữa các tính năng của Claude Code (skills, hooks, subagents, MCP) sẽ giải quyết được những vướng mắc phổ biến nhất của nhóm?

## Bước tiếp theo

Trong bài học tiếp theo, bạn sẽ tìm hiểu cách chia sẻ skills với nhóm và tổ chức của mình — từ việc commit vào các repository, phân phối qua plugin, cho đến triển khai trên toàn doanh nghiệp thông qua các thiết lập được quản lý (managed settings).

---

## Phụ đề / Lời giảng Video

Claude Code cung cấp nhiều tùy chọn tùy chỉnh: Skills, CLAUDE.md, subagents, hooks và MCP servers. Chúng giải quyết những bài toán khác nhau. Biết khi nào nên dùng từng loại sẽ giúp bạn tránh xây dựng sai hướng. Vậy hãy cùng điểm qua chi tiết từng tính năng.

CLAUDE.md luôn được nạp vào mọi cuộc hội thoại. Vì vậy, nếu bạn muốn Claude sử dụng chế độ TypeScript strict mode trong dự án này, hãy đặt quy định đó vào file CLAUDE.md. Ngược lại, skills được nạp theo nhu cầu. Khi Claude khớp một yêu cầu, danh sách kiểm tra review PR của bạn không cần phải nằm trong ngữ cảnh lúc bạn đang viết code mới; nó sẽ chỉ kích hoạt khi bạn yêu cầu review. Do đó, hãy dùng CLAUDE.md cho các tiêu chuẩn toàn dự án luôn được áp dụng, các ràng buộc như không bao giờ chỉnh sửa database schema, lựa chọn framework ưu tiên và quy chuẩn viết code. Sau đó, hãy dùng skills cho kiến thức chuyên môn theo từng tác vụ, những kiến thức chỉ liên quan ở một số thời điểm, và các quy trình chi tiết có thể làm rối mọi cuộc hội thoại.

Skills bổ sung kiến thức vào cuộc hội thoại hiện tại của bạn. Khi một skill kích hoạt, các chỉ dẫn của nó sẽ nhập vào ngữ cảnh đang có. Trong khi đó, subagents chạy trong một ngữ cảnh tách biệt. Chúng nhận một tác vụ, xử lý độc lập và trả về kết quả, hoàn toàn tách rời khỏi cuộc hội thoại chính. Hãy dùng subagents khi bạn muốn ủy quyền một tác vụ cho một ngữ cảnh thực thi tách biệt, khi bạn cần quyền truy cập công cụ khác với cuộc hội thoại chính, hoặc khi bạn muốn tách biệt giữa công việc được ủy quyền và ngữ cảnh chính. Còn hãy dùng skills khi bạn muốn tăng cường kiến thức cho Claude cho tác vụ hiện tại và khi chuyên môn đó được áp dụng xuyên suốt cuộc hội thoại.

Hooks kích hoạt theo sự kiện. Một hook có thể chạy linter mỗi khi Claude lưu file, hoặc kiểm tra tính hợp lệ của dữ liệu đầu vào trước một số tool call nhất định. Tất cả chúng đều hoạt động theo sự kiện, trong khi skills lại hoạt động theo yêu cầu — chúng kích hoạt dựa trên nội dung bạn đang hỏi. Vì vậy, hãy dùng hooks cho các thao tác cần chạy mỗi khi lưu file, bước kiểm tra trước những tool call cụ thể, hoặc các tác vụ tự động đi kèm sau hành động của Claude. Còn hãy dùng skills cho những kiến thức định hướng cách Claude xử lý yêu cầu và các hướng dẫn tác động đến quá trình suy luận của Claude.

Một cấu hình điển hình có thể bao gồm file CLAUDE.md cho các tiêu chuẩn dự án luôn được áp dụng, skills cho kiến thức chuyên môn theo từng tác vụ, và hooks cho các thao tác tự động. Mỗi tính năng đảm nhận thế mạnh riêng. Đừng cố ép mọi thứ vào skills khi một tùy chọn khác phù hợp nhất. Bạn có thể sử dụng nhiều tính năng cùng lúc.

Skills cung cấp kiến thức chuyên môn tự động theo từng tác vụ. CLAUDE.md dành cho các chỉ dẫn luôn bật. Subagents chạy trong các ngữ cảnh tách biệt. Hooks kích hoạt theo sự kiện. MCP cung cấp các công cụ bên ngoài. Hãy dùng skills khi bạn có kiến thức mà Claude cần tự động áp dụng lúc chủ đề liên quan, và kết hợp chúng với các tính năng khác để tùy chỉnh toàn diện.
