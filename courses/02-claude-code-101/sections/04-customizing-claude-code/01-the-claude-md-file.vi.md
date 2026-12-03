# 4.1 — File CLAUDE.md

- **Khóa học:** Claude Code 101 · **Chương 4:** Tùy biến Claude Code
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/the-claude-md-file
- **Bản tiếng Anh gốc:** [`01-the-claude-md-file.en.md`](./01-the-claude-md-file.en.md)

---

### File CLAUDE.md

Một trong những tính năng hữu ích nhất của Claude Code là file CLAUDE.md. File này cung cấp cho Claude Code bộ nhớ dài hạn (persistent memory) về dự án của bạn.

## Vấn đề được giải quyết

Khi bạn mở Claude Code mà chưa có file CLAUDE.md, mọi phiên làm việc đều bắt đầu lại từ đầu. Claude phải tự khám phá lại codebase, tìm hiểu các dependency cần thiết và nắm bắt những tính năng đã được triển khai. Đôi khi nó sẽ tự suy đoán, khiến việc định hướng Claude đi đúng hướng trở nên khó khăn hơn.

CLAUDE.md giải quyết triệt để vấn đề này. Đây là một file Markdown bạn thêm vào thư mục gốc của dự án, và Claude Code sẽ tự động đọc nó mỗi khi bạn bắt đầu một phiên làm việc. Hãy hình dung nó như một kịch bản hướng dẫn nhập môn (onboarding script) cho codebase của bạn. Toàn bộ nội dung của file CLAUDE.md sẽ được nối thêm vào prompt của bạn.

## Ví dụ minh họa

Dưới đây là cấu trúc của một file CLAUDE.md điển hình:

```
# Project

This is a Next.js 15 app using the App Router, Tailwind, and Drizzle ORM.

# Commands
- Dev server: `pnpm dev`
- Run tests: `pnpm test`
- Lint: `pnpm lint`

# Code Style
- Use 2-space indentation
- Prefer named exports
- All API routes go in app/api/
- Use server actions instead of API routes where possible
```

Rất đơn giản và trực quan. Giờ đây, nếu bạn yêu cầu Claude Code tạo một React component, nó đã biết sẵn phải dùng Tailwind để tạo kiểu và tuân thủ các quy ước code của bạn.

![A CLAUDE.md file open in VS Code showing project info, commands, and code style rules](https://academy.claude.com/assets/media/3bc0b82a5595e143f7c169346d9cca4e578013befa12eeb71963851299cb097b.jpg)

## CLAUDE.md dành cho làm việc nhóm

Bạn có thể (và nên) commit file CLAUDE.md lên hệ thống quản lý phiên bản để cả nhóm cùng hưởng lợi. Thực tế, có một hệ thống phân cấp các file bộ nhớ tùy thuộc vào đối tượng sử dụng:

- **CLAUDE.md cấp dự án (Project-level)** nằm ở thư mục gốc của dự án và được chia sẻ với cả nhóm.

- **CLAUDE.md cấp người dùng (User-level)** nằm trong thư mục cấu hình của bạn. File này chỉ dành riêng cho bạn và áp dụng cho mọi dự án. Hãy đặt các tùy chọn cá nhân của bạn vào đây.

## Mẹo sử dụng

**Lưu các chỉnh sửa vào bộ nhớ.** Nếu bạn thấy mình phải nhắc nhở Claude lặp đi lặp lại — chẳng hạn như yêu cầu luôn dùng server actions thay vì API routes — hãy yêu cầu Claude lưu quy tắc đó vào bộ nhớ. Lần sau khi mở dự án, Claude sẽ tự động ghi nhớ.

![Asking Claude to save a rule to the CLAUDE.md file — always use server actions instead of API routes](https://academy.claude.com/assets/media/aa738f148200bde3fe73a9c6457da77f035577f249bc0dc74149c1b91b0328ae.jpg)

**Tham chiếu tài liệu dự án.** Nếu trong dự án có sẵn tài liệu bạn muốn Claude tham khảo, hãy dùng ký hiệu `@` kèm theo đường dẫn file:

```
## README.md

Please read if you need more info: @README.md
```

**Bắt đầu khi chưa có file.** Chúng tôi khuyên bạn nên khởi đầu dự án mà chưa cần tạo ngay file CLAUDE.md để quan sát xem bạn thường xuyên phải điều chỉnh mô hình ở những điểm nào. Cách này giúp file CLAUDE.md của bạn luôn gọn nhẹ và chỉ tập trung vào những thông tin thực sự cần thiết. Khi đã sẵn sàng, hãy chạy lệnh `/init` để Claude tự động tạo file cho bạn.

## Tóm tắt

Sự khác biệt giữa một phiên làm việc gây ức chế và một phiên làm việc hiệu quả với Claude Code thường nằm ở ngữ cảnh (context) — và file CLAUDE.md chính là cách bạn cung cấp ngữ cảnh đó. Hãy bắt đầu với tech stack, các tùy chọn ưu tiên và những câu lệnh thường dùng, rồi mở rộng dần trong quá trình phát triển.

---

## Phụ đề / Lời giảng Video

Một trong những phần hữu ích nhất của Claude Code chính là file CLAUDE.md. Nó cung cấp cho Claude Code bộ nhớ dài hạn về dự án của bạn. Khi bạn mở Claude Code mà không có file CLAUDE.md, mọi thứ gần như phải bắt đầu lại từ đầu ở mỗi lần chạy. Claude phải tự khám phá lại codebase, tìm hiểu các dependency cần thiết cũng như những tính năng đã được triển khai. Đôi khi nó buộc phải tự phỏng đoán, khiến việc điều hướng Claude đi đúng hướng trở nên khó khăn hơn.

Và đó là lúc CLAUDE.md phát huy tác dụng. Đây là một file Markdown bạn thêm vào thư mục gốc của dự án, và Claude Code sẽ tự động đọc nó mỗi khi bạn bắt đầu một phiên làm việc. Nó giống như một kịch bản hướng dẫn nhập môn cho codebase của bạn vậy. Nói một cách đơn giản, nội dung của file CLAUDE.md sẽ được nối thêm vào chính prompt của bạn. Bạn cũng có thể chạy lệnh /init để Claude tự tạo một file dựa trên codebase hiện có.

Hãy cùng xem qua một ví dụ nhé. Đây là một ứng dụng Next.js 15 sử dụng App Router, Tailwind và Drizzle ORM. Phần các câu lệnh gồm có dev server, chạy test, lint; phần quy chuẩn code gồm dùng thụt lề 2 dấu cách, ưu tiên named exports, tất cả API routes đều đặt trong app/API, và ưu tiên dùng server actions thay cho API routes bất cứ khi nào có thể. Mọi thứ khá đơn giản. Giờ đây, nếu tôi yêu cầu Claude Code tạo một React component, nó sẽ biết ngay cách tạo kiểu bằng Tailwind hoặc bất kỳ CSS framework nào tôi đang sử dụng. Có thể thấy Claude hoàn thành công việc tốt hơn ngay từ đầu thay vì phải mất thời gian tìm hiểu xem mọi thứ nằm ở đâu trước tiên.

Và trước khi bạn kịp thắc mắc thì câu trả lời là có: bạn hoàn toàn nên chia sẻ file này qua hệ thống quản lý phiên bản để cả nhóm cùng sử dụng. Tuy nhiên, thực tế có một hệ thống phân cấp các file bộ nhớ tùy thuộc vào đối tượng sử dụng. Đầu tiên là file CLAUDE.md cấp dự án nằm trong thư mục gốc của dự án. Tiếp theo là file CLAUDE.md cấp người dùng nằm trong thư mục cấu hình của bạn. File này chỉ dành riêng cho bạn và áp dụng trên tất cả các dự án, vì vậy hãy đưa các tùy chọn cá nhân của bạn vào đây, chẳng hạn như phong cách viết comment trong code.

Đầu tiên, nếu bạn phải nhắc Claude sửa một thói quen nào đó — như luôn dùng server actions thay vì API routes — hãy yêu cầu rõ ràng để Claude lưu lại vào bộ nhớ, nhờ vậy mỗi lần bạn quay lại dự án này, nó đều sẽ ghi nhớ. Thứ hai, nếu trong dự án có tài liệu mà bạn muốn Claude tham khảo, chỉ cần dùng ký hiệu @ kèm theo đường dẫn file. Và thứ ba, chúng tôi khuyên bạn nên bắt đầu dự án mà chưa có file CLAUDE.md để dễ dàng nhận ra những chỗ bạn liên tục phải uốn nắn lại mô hình. Điều này giúp file CLAUDE.md luôn gọn nhẹ và chỉ chứa những thông tin thực sự cần thiết để Claude làm việc.

Sự khác biệt giữa một phiên làm việc gây ức chế và một phiên làm việc hiệu quả với Claude Code nằm ở yếu tố ngữ cảnh, và file CLAUDE.md chính là cách bạn cung cấp ngữ cảnh đó. Hãy bắt đầu bằng tech stack, các tùy chọn ưu tiên và các câu lệnh của bạn, rồi tiếp tục bồi đắp thêm dần trong quá trình làm việc.
