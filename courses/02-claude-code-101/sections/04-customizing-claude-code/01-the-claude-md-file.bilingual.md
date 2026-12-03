# 4.1 — The CLAUDE.md file
**Tiêu đề (VI):** File CLAUDE.md
- **Khóa học:** Claude Code 101 · **Chương 4:** Customizing Claude Code
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/the-claude-md-file
- **Bản tiếng Anh nguyên gốc:** [`01-the-claude-md-file.en.md`](./01-the-claude-md-file.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### The CLAUDE.md File
### File CLAUDE.md

> **EN:**
> One of the most useful features in Claude Code is the CLAUDE.md file. It
> gives Claude Code persistent memory about your project.

**VI:** Một trong những tính năng hữu ích nhất của Claude Code là file CLAUDE.md. File này cung cấp cho Claude Code bộ nhớ dài hạn (persistent memory) về dự án của bạn.

## The Problem It Solves
## Vấn đề được giải quyết

> **EN:**
> When you open Claude Code without a CLAUDE.md file, it starts fresh every time. It has to re-explore your codebase, figure out what dependencies are needed, and understand what features are already implemented. Sometimes it makes assumptions, which makes it harder to steer Claude in the right direction.

**VI:** Khi bạn mở Claude Code mà chưa có file CLAUDE.md, mọi phiên làm việc đều bắt đầu lại từ đầu. Claude phải tự khám phá lại codebase, tìm hiểu các dependency cần thiết và nắm bắt những tính năng đã được triển khai. Đôi khi nó sẽ tự suy đoán, khiến việc định hướng Claude đi đúng hướng trở nên khó khăn hơn.

> **EN:**
> CLAUDE.md solves this. It's a Markdown file you add to the root of your project, and Claude Code reads it automatically every time you start a session. Think of it as an onboarding script for your codebase. The contents of the CLAUDE.md file are appended to your prompt.

**VI:** CLAUDE.md giải quyết triệt để vấn đề này. Đây là một file Markdown bạn thêm vào thư mục gốc của dự án, và Claude Code sẽ tự động đọc nó mỗi khi bạn bắt đầu một phiên làm việc. Hãy hình dung nó như một kịch bản hướng dẫn nhập môn (onboarding script) cho codebase của bạn. Toàn bộ nội dung của file CLAUDE.md sẽ được nối thêm vào prompt của bạn.

## An Example
## Ví dụ minh họa

> **EN:**
> Here's what a typical CLAUDE.md file looks like:

**VI:** Dưới đây là cấu trúc của một file CLAUDE.md điển hình:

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

> **EN:**
> It's straightforward. Now if you ask Claude Code to create a React component, it already knows to use Tailwind for styling and to follow your code conventions.

**VI:** Rất đơn giản và trực quan. Giờ đây, nếu bạn yêu cầu Claude Code tạo một React component, nó đã biết sẵn phải dùng Tailwind để tạo kiểu và tuân thủ các quy ước code của bạn.

![A CLAUDE.md file open in VS Code showing project info, commands, and code style rules](https://academy.claude.com/assets/media/3bc0b82a5595e143f7c169346d9cca4e578013befa12eeb71963851299cb097b.jpg)

## CLAUDE.md is for Teams
## CLAUDE.md dành cho làm việc nhóm

> **EN:**
> You can (and should) commit your CLAUDE.md to version control so your team benefits from it. There's actually a hierarchy of memory files depending on who they're for:

**VI:** Bạn có thể (và nên) commit file CLAUDE.md lên hệ thống quản lý phiên bản để cả nhóm cùng hưởng lợi. Thực tế, có một hệ thống phân cấp các file bộ nhớ tùy thuộc vào đối tượng sử dụng:

> **EN:**
> - **Project-level CLAUDE.md** lives in the root directory of your project. Shared with the team.

**VI:** - **CLAUDE.md cấp dự án (Project-level)** nằm ở thư mục gốc của dự án và được chia sẻ với cả nhóm.

> **EN:**
> - **User-level CLAUDE.md** lives in your configuration folder. This one is just for you and applies across all your projects. Put your personal preferences here.

**VI:** - **CLAUDE.md cấp người dùng (User-level)** nằm trong thư mục cấu hình của bạn. File này chỉ dành riêng cho bạn và áp dụng cho mọi dự án. Hãy đặt các tùy chọn cá nhân của bạn vào đây.

## Tips
## Mẹo sử dụng

> **EN:**
> **Save corrections to memory.** If you find yourself correcting Claude repeatedly — like telling it to always use server actions instead of API routes — explicitly ask Claude to save that rule to memory. Next time you open the project, it'll know.

**VI:** **Lưu các chỉnh sửa vào bộ nhớ.** Nếu bạn thấy mình phải nhắc nhở Claude lặp đi lặp lại — chẳng hạn như yêu cầu luôn dùng server actions thay vì API routes — hãy yêu cầu Claude lưu quy tắc đó vào bộ nhớ. Lần sau khi mở dự án, Claude sẽ tự động ghi nhớ.

![Asking Claude to save a rule to the CLAUDE.md file — always use server actions instead of API routes](https://academy.claude.com/assets/media/aa738f148200bde3fe73a9c6457da77f035577f249bc0dc74149c1b91b0328ae.jpg)

> **EN:**
> **Reference project docs.** If you have documentation in your project that you want Claude to reference, use the `@` symbol with the file path:

**VI:** **Tham chiếu tài liệu dự án.** Nếu trong dự án có sẵn tài liệu bạn muốn Claude tham khảo, hãy dùng ký hiệu `@` kèm theo đường dẫn file:

```
## README.md

Please read if you need more info: @README.md
```

> **EN:**
> **Start without one.** We recommend starting a project without a CLAUDE.md file so you can see where you constantly have to course-correct the model. This keeps your CLAUDE.md compact and focused on only the necessary information. When you're ready, run `/init` to have Claude generate one for you.

**VI:** **Bắt đầu khi chưa có file.** Chúng tôi khuyên bạn nên khởi đầu dự án mà chưa cần tạo ngay file CLAUDE.md để quan sát xem bạn thường xuyên phải điều chỉnh mô hình ở những điểm nào. Cách này giúp file CLAUDE.md của bạn luôn gọn nhẹ và chỉ tập trung vào những thông tin thực sự cần thiết. Khi đã sẵn sàng, hãy chạy lệnh `/init` để Claude tự động tạo file cho bạn.

## Recap
## Tóm tắt

> **EN:**
> The difference between a frustrating Claude Code session and a productive one often comes down to context — and the CLAUDE.md file is how you provide that context. Start with your stack, your preferences, and your commands, then build from there as you go.

**VI:** Sự khác biệt giữa một phiên làm việc gây ức chế và một phiên làm việc hiệu quả với Claude Code thường nằm ở ngữ cảnh (context) — và file CLAUDE.md chính là cách bạn cung cấp ngữ cảnh đó. Hãy bắt đầu với tech stack, các tùy chọn ưu tiên và những câu lệnh thường dùng, rồi mở rộng dần trong quá trình phát triển.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** One of the most useful parts of Claude Code is the CLAUDE.md file. It gives Claude Code persistent memory about your project. When you open up Claude Code without a CLAUDE.md file, it's like it has to start fresh every single time. It has to re-explore your code base, understand what dependencies are needed, and the features that are already implemented. Sometimes it has to make assumptions which makes it harder for us to steer Claude in the right direction.

**VI:** Một trong những phần hữu ích nhất của Claude Code chính là file CLAUDE.md. Nó cung cấp cho Claude Code bộ nhớ dài hạn về dự án của bạn. Khi bạn mở Claude Code mà không có file CLAUDE.md, mọi thứ gần như phải bắt đầu lại từ đầu ở mỗi lần chạy. Claude phải tự khám phá lại codebase, tìm hiểu các dependency cần thiết cũng như những tính năng đã được triển khai. Đôi khi nó buộc phải tự phỏng đoán, khiến việc điều hướng Claude đi đúng hướng trở nên khó khăn hơn.

> **EN:** But that's where CLAUDE.md comes in. It's a markdown file that you add to the root of your project and Claude Code reads it automatically every time you start a session. It's like an onboarding script for your code base. Simply put, the contents of CLAUDE.md file are appended to your own prompt. You can run the /init command which will make Claude generate one based off of your code base.

**VI:** Và đó là lúc CLAUDE.md phát huy tác dụng. Đây là một file Markdown bạn thêm vào thư mục gốc của dự án, và Claude Code sẽ tự động đọc nó mỗi khi bạn bắt đầu một phiên làm việc. Nó giống như một kịch bản hướng dẫn nhập môn cho codebase của bạn vậy. Nói một cách đơn giản, nội dung của file CLAUDE.md sẽ được nối thêm vào chính prompt của bạn. Bạn cũng có thể chạy lệnh /init để Claude tự tạo một file dựa trên codebase hiện có.

> **EN:** So let's have a look at one. This is a Next.js 15 app using the app router, Tailwind, and Drizzle ORM. Command, dev server, run tests, lint, code style, use two space indentation, preferred named exports, all API routes go in app/API, use server actions instead of API routes where possible. And it's pretty straightforward. Now, if I ask Claude Code to create a React component, it knows how to style it with Tailwind or any other CSS framework that I'm using. We can see that Claude does a better job at doing its job right off the bat versus having to understand where everything is at first.

**VI:** Hãy cùng xem qua một ví dụ nhé. Đây là một ứng dụng Next.js 15 sử dụng App Router, Tailwind và Drizzle ORM. Phần các câu lệnh gồm có dev server, chạy test, lint; phần quy chuẩn code gồm dùng thụt lề 2 dấu cách, ưu tiên named exports, tất cả API routes đều đặt trong app/API, và ưu tiên dùng server actions thay cho API routes bất cứ khi nào có thể. Mọi thứ khá đơn giản. Giờ đây, nếu tôi yêu cầu Claude Code tạo một React component, nó sẽ biết ngay cách tạo kiểu bằng Tailwind hoặc bất kỳ CSS framework nào tôi đang sử dụng. Có thể thấy Claude hoàn thành công việc tốt hơn ngay từ đầu thay vì phải mất thời gian tìm hiểu xem mọi thứ nằm ở đâu trước tiên.

> **EN:** And before you ask, the answer is yes. You share this in your version control for your team to use, but there's actually a hierarchy of memory files depending on who is for. So first you have your project level CLAUDE.md that lives in the root directory of your project. You have a user level CLAUDE.md that lives in your configuration folder. This one is just for you and goes across all your projects. So put your personal preferences here like how you write code comments.

**VI:** Và trước khi bạn kịp thắc mắc thì câu trả lời là có: bạn hoàn toàn nên chia sẻ file này qua hệ thống quản lý phiên bản để cả nhóm cùng sử dụng. Tuy nhiên, thực tế có một hệ thống phân cấp các file bộ nhớ tùy thuộc vào đối tượng sử dụng. Đầu tiên là file CLAUDE.md cấp dự án nằm trong thư mục gốc của dự án. Tiếp theo là file CLAUDE.md cấp người dùng nằm trong thư mục cấu hình của bạn. File này chỉ dành riêng cho bạn và áp dụng trên tất cả các dự án, vì vậy hãy đưa các tùy chọn cá nhân của bạn vào đây, chẳng hạn như phong cách viết comment trong code.

> **EN:** First, if you have to correct Claude to do something like always use server actions instead of API routes, then explicitly ask Claude to save this to memory so that when you come back to this project, it will know every single time. Second, if you have docs in your project that you want Claude to reference, just use the @ symbol with the file path. And third is we recommend you start off a project without a CLAUDE.md file so you can see where you have to constantly course correct the model. This keeps your CLAUDE.md file compact and contained only the necessary information that Claude can work with.

**VI:** Đầu tiên, nếu bạn phải nhắc Claude sửa một thói quen nào đó — như luôn dùng server actions thay vì API routes — hãy yêu cầu rõ ràng để Claude lưu lại vào bộ nhớ, nhờ vậy mỗi lần bạn quay lại dự án này, nó đều sẽ ghi nhớ. Thứ hai, nếu trong dự án có tài liệu mà bạn muốn Claude tham khảo, chỉ cần dùng ký hiệu @ kèm theo đường dẫn file. Và thứ ba, chúng tôi khuyên bạn nên bắt đầu dự án mà chưa có file CLAUDE.md để dễ dàng nhận ra những chỗ bạn liên tục phải uốn nắn lại mô hình. Điều này giúp file CLAUDE.md luôn gọn nhẹ và chỉ chứa những thông tin thực sự cần thiết để Claude làm việc.

> **EN:** The difference between a frustrating Claude Code session and a productive one comes down to the context and the CLAUDE.md files how you provide that context. Start with your stack, your preferences, and then commands. And just build from there as you go.

**VI:** Sự khác biệt giữa một phiên làm việc gây ức chế và một phiên làm việc hiệu quả với Claude Code nằm ở yếu tố ngữ cảnh, và file CLAUDE.md chính là cách bạn cung cấp ngữ cảnh đó. Hãy bắt đầu bằng tech stack, các tùy chọn ưu tiên và các câu lệnh của bạn, rồi tiếp tục bồi đắp thêm dần trong quá trình làm việc.
