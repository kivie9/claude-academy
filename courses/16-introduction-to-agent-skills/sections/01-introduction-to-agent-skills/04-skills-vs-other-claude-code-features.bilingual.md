# 1.4 — Skills vs. other Claude Code features
**Tiêu đề (VI):** Skills so với các tính năng khác của Claude Code
- **Khóa học:** Introduction to agent skills · **Chương 1:** Introduction to agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/skills-vs-other-claude-code-features
- **Bản tiếng Anh nguyên gốc:** [`04-skills-vs-other-claude-code-features.en.md`](./04-skills-vs-other-claude-code-features.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 6 minutes*

**VI:** *Thời lượng ước tính: 6 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Compare skills to CLAUDE.md, subagents, hooks, and MCP servers

**VI:** - So sánh skills với CLAUDE.md, subagents, hooks và MCP servers

> **EN:**
> - Choose the right Claude Code customization feature for a given use case

**VI:** - Chọn đúng tính năng tùy chỉnh của Claude Code cho từng tình huống sử dụng

> **EN:**
> - Design a complementary setup that combines multiple features effectively

**VI:** - Thiết kế cấu hình bổ trợ kết hợp nhiều tính năng một cách hiệu quả

## Skills vs. other Claude Code features
## Skills so với các tính năng khác của Claude Code

> **EN:**
> Claude Code offers several customization options, and choosing the wrong
> one can lead to unnecessary complexity. This video breaks down when to use
> skills versus CLAUDE.md, subagents, hooks, and MCP servers. You'll learn
> the key differences between each option and how they complement each other
> in a typical development setup.

**VI:** Claude Code cung cấp nhiều tùy chọn tùy chỉnh, và việc chọn nhầm tùy chọn có thể dẫn đến sự phức tạp không cần thiết. Video này sẽ phân tích khi nào nên dùng skills thay vì CLAUDE.md, subagents, hooks và MCP servers. Bạn sẽ nắm được những điểm khác biệt cốt lõi giữa từng tùy chọn và cách chúng bổ trợ cho nhau trong một quy trình phát triển điển hình.

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - **CLAUDE.md** loads into every conversation and is best for always-on project standards. **Skills** load on demand and are best for task-specific expertise

**VI:** - **CLAUDE.md** được nạp vào mọi cuộc hội thoại và phù hợp nhất cho các tiêu chuẩn dự án luôn được áp dụng. **Skills** chỉ được nạp khi cần và phù hợp nhất cho kiến thức chuyên môn theo từng tác vụ

> **EN:**
> - **Subagents** run in isolated execution contexts — use them for delegated work. **Skills** add knowledge to your current conversation

**VI:** - **Subagents** chạy trong các ngữ cảnh thực thi tách biệt — hãy dùng chúng cho các công việc được ủy quyền. **Skills** bổ sung kiến thức trực tiếp vào cuộc hội thoại hiện tại của bạn

> **EN:**
> - **Hooks** are event-driven (fire on file saves, tool calls). **Skills** are request-driven (activate based on what you're asking)

**VI:** - **Hooks** hoạt động theo sự kiện (kích hoạt khi lưu file, thực hiện tool call). **Skills** hoạt động theo yêu cầu (kích hoạt dựa trên nội dung bạn đang hỏi)

> **EN:**
> - **MCP servers** provide external tools and integrations — a different category entirely from skills

**VI:** - **MCP servers** cung cấp các công cụ và tích hợp bên ngoài — hoàn toàn thuộc một nhóm khác biệt so với skills

> **EN:**
> - Each feature handles its own specialty — **combine them** rather than forcing everything into one approach

**VI:** - Mỗi tính năng đảm nhận thế mạnh riêng — hãy **kết hợp chúng** thay vì cố nhồi nhét mọi thứ vào một cách tiếp cận duy nhất

> **EN:**
> Claude Code offers several customization options: Skills, CLAUDE.md, subagents, hooks, and MCP servers. They solve different problems, and knowing when to use each prevents you from building the wrong thing. Let's break them down.

**VI:** Claude Code cung cấp nhiều tùy chọn tùy chỉnh: Skills, CLAUDE.md, subagents, hooks và MCP servers. Mỗi tính năng giải quyết một bài toán khác nhau, và việc biết khi nào nên dùng tính năng nào sẽ giúp bạn tránh xây dựng sai hướng. Hãy cùng phân tích chi tiết từng loại.

## CLAUDE.md vs Skills
## CLAUDE.md so với Skills

> **EN:**
> CLAUDE.md loads into every conversation, always. If you want Claude to use TypeScript strict mode in your project, put it in your CLAUDE.md file.

**VI:** CLAUDE.md luôn được nạp vào mọi cuộc hội thoại. Nếu bạn muốn Claude sử dụng chế độ TypeScript strict mode trong dự án của mình, hãy đưa quy định đó vào file CLAUDE.md.

> **EN:**
> Skills load on demand. When Claude matches a request to a skill, that skill's instructions join the conversation. Your PR review checklist doesn't need to be in context when you're writing new code — it activates when you ask for a review.

**VI:** Skills được nạp theo nhu cầu. Khi Claude khớp một yêu cầu với một skill, các chỉ dẫn của skill đó mới được đưa vào cuộc hội thoại. Danh sách kiểm tra review PR của bạn không cần phải nằm sẵn trong ngữ cảnh khi bạn đang viết code mới — nó chỉ kích hoạt khi bạn yêu cầu review.

![](https://academy.claude.com/assets/media/5b601bf3261dea9cac381a074d1319512d2a169f1b45d847197a86fab9c106f6.png)

> **EN:**
> **Use CLAUDE.md for:**

**VI:** **Dùng CLAUDE.md cho:**

> **EN:**
> - Project-wide standards that always apply

**VI:** - Các tiêu chuẩn toàn dự án luôn được áp dụng

> **EN:**
> - Constraints like "never modify the database schema"

**VI:** - Các ràng buộc như "không bao giờ chỉnh sửa database schema"

> **EN:**
> - Framework preferences and coding style

**VI:** - Lựa chọn framework ưu tiên và quy chuẩn viết code (coding style)

> **EN:**
> **Use Skills for:**

**VI:** **Dùng Skills cho:**

> **EN:**
> - Task-specific expertise

**VI:** - Kiến thức chuyên môn theo từng tác vụ

> **EN:**
> - Knowledge that's only relevant sometimes

**VI:** - Kiến thức chỉ liên quan ở một số thời điểm nhất định

> **EN:**
> - Detailed procedures that would clutter every conversation

**VI:** - Các quy trình chi tiết có thể gây rối nếu xuất hiện trong mọi cuộc hội thoại

## Skills vs Subagents
## Skills so với Subagents

> **EN:**
> Skills add knowledge to your current conversation. When a skill activates, its instructions join the existing context.

**VI:** Skills bổ sung kiến thức vào cuộc hội thoại hiện tại của bạn. Khi một skill kích hoạt, các chỉ dẫn của nó sẽ nhập vào ngữ cảnh đang có.

> **EN:**
> Subagents run in a separate context. They receive a task, work on it independently, and return results. They're isolated from the main conversation.

**VI:** Subagents chạy trong một ngữ cảnh tách biệt. Chúng nhận một tác vụ, xử lý độc lập và trả về kết quả, hoàn toàn tách rời khỏi cuộc hội thoại chính.

> **EN:**
> **Use Subagents when:**

**VI:** **Dùng Subagents khi:**

> **EN:**
> - You want to delegate a task to a separate execution context

**VI:** - Bạn muốn ủy quyền một tác vụ cho một ngữ cảnh thực thi tách biệt

> **EN:**
> - You need different tool access than the main conversation

**VI:** - Bạn cần quyền truy cập công cụ khác với cuộc hội thoại chính

> **EN:**
> - You want isolation between delegated work and your main context

**VI:** - Bạn muốn tách biệt giữa công việc được ủy quyền và ngữ cảnh chính của mình

> **EN:**
> **Use Skills when:**

**VI:** **Dùng Skills khi:**

> **EN:**
> - You want to enhance Claude's knowledge for the current task

**VI:** - Bạn muốn bổ sung kiến thức cho Claude để phục vụ tác vụ hiện tại

> **EN:**
> - The expertise applies throughout a conversation

**VI:** - Kiến thức chuyên môn đó cần được áp dụng xuyên suốt cuộc hội thoại

## Skills vs Hooks
## Skills so với Hooks

> **EN:**
> Hooks fire on events. A hook might run a linter every time Claude saves a file, or validate input before certain tool calls. They're event-driven.

**VI:** Hooks kích hoạt theo sự kiện. Một hook có thể chạy linter mỗi khi Claude lưu file, hoặc kiểm tra tính hợp lệ của dữ liệu đầu vào trước một số tool call nhất định. Chúng hoạt động theo cơ chế hướng sự kiện (event-driven).

> **EN:**
> Skills are request-driven. They activate based on what you're asking.

**VI:** Skills hoạt động theo yêu cầu (request-driven). Chúng kích hoạt dựa trên nội dung bạn đang yêu cầu.

> **EN:**
> **Use Hooks for:**

**VI:** **Dùng Hooks cho:**

> **EN:**
> - Operations that should run on every file save

**VI:** - Các thao tác cần chạy mỗi khi lưu file

> **EN:**
> - Validation before specific tool calls

**VI:** - Kiểm tra tính hợp lệ trước các tool call cụ thể

> **EN:**
> - Automated side effects of Claude's actions

**VI:** - Các tác vụ tự động đi kèm sau những hành động của Claude

> **EN:**
> **Use Skills for:**

**VI:** **Dùng Skills cho:**

> **EN:**
> - Knowledge that informs how Claude handles requests

**VI:** - Kiến thức định hướng cách Claude xử lý yêu cầu

> **EN:**
> - Guidelines that affect Claude's reasoning

**VI:** - Các hướng dẫn tác động đến quá trình suy luận của Claude

## Putting It All Together
## Kết hợp tất cả lại với nhau

> **EN:**
> A typical setup might include:

**VI:** Một cấu hình điển hình có thể bao gồm:

> **EN:**
> - **CLAUDE.md** — always-on project standards

**VI:** - **CLAUDE.md** — các tiêu chuẩn dự án luôn được áp dụng

> **EN:**
> - **Skills** — task-specific expertise that loads on demand

**VI:** - **Skills** — kiến thức chuyên môn theo từng tác vụ được nạp khi cần

> **EN:**
> - **Hooks** — automated operations triggered by events

**VI:** - **Hooks** — các thao tác tự động được kích hoạt bởi sự kiện

> **EN:**
> - **Subagents** — isolated execution contexts for delegated work

**VI:** - **Subagents** — các ngữ cảnh thực thi tách biệt cho công việc được ủy quyền

> **EN:**
> - **MCP servers** — external tools and integrations

**VI:** - **MCP servers** — các công cụ và tích hợp bên ngoài

> **EN:**
> Each handles its own specialty. Don't force everything into skills when another option fits better — and you can use multiple at a time. Skills provide automatic task-specific expertise, CLAUDE.md is for always-on instructions, subagents run in isolated contexts, hooks fire on events, and MCP provides external tools.

**VI:** Mỗi tính năng đảm nhận thế mạnh riêng. Đừng cố ép mọi thứ vào skills khi có một tùy chọn khác phù hợp hơn — và bạn hoàn toàn có thể sử dụng nhiều tính năng cùng lúc. Skills cung cấp kiến thức chuyên môn tự động theo từng tác vụ, CLAUDE.md dành cho các chỉ dẫn luôn bật, subagents chạy trong các ngữ cảnh tách biệt, hooks kích hoạt theo sự kiện, còn MCP cung cấp các công cụ bên ngoài.

> **EN:**
> Use skills when you have knowledge that Claude should apply automatically when the topic is relevant, and combine them with other features for comprehensive customization.

**VI:** Hãy dùng skills khi bạn có những kiến thức mà Claude cần tự động áp dụng mỗi khi chủ đề liên quan xuất hiện, đồng thời kết hợp chúng với các tính năng khác để tùy chỉnh toàn diện.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Look at your current CLAUDE.md file. Is there anything in it that would work better as a skill (loaded only when relevant)?

**VI:** - Hãy xem lại file CLAUDE.md hiện tại của bạn. Có nội dung nào trong đó sẽ hiệu quả hơn nếu chuyển thành một skill (chỉ nạp khi liên quan) không?

> **EN:**
> - Think about your team's development workflow. Which combination of Claude Code features (skills, hooks, subagents, MCP) would address your most common pain points?

**VI:** - Hãy nghĩ về quy trình phát triển phần mềm của nhóm bạn. Sự kết hợp nào giữa các tính năng của Claude Code (skills, hooks, subagents, MCP) sẽ giải quyết được những vướng mắc phổ biến nhất của nhóm?

## What's next
## Bước tiếp theo

> **EN:**
> In the next lesson, you'll learn how to share skills with your team and organization — from committing them to repositories, to distributing via plugins, to enterprise-wide deployment through managed settings.

**VI:** Trong bài học tiếp theo, bạn sẽ tìm hiểu cách chia sẻ skills với nhóm và tổ chức của mình — từ việc commit vào các repository, phân phối qua plugin, cho đến triển khai trên toàn doanh nghiệp thông qua các thiết lập được quản lý (managed settings).

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Claude Code offers several customization options. Skills, CLAUDE.md, subagents, hooks, MCP servers. They solve different problems. Knowing when to use each prevents you from building the wrong thing. So let's run them down.

**VI:** Claude Code cung cấp nhiều tùy chọn tùy chỉnh: Skills, CLAUDE.md, subagents, hooks và MCP servers. Chúng giải quyết những bài toán khác nhau. Biết khi nào nên dùng từng loại sẽ giúp bạn tránh xây dựng sai hướng. Vậy hãy cùng điểm qua chi tiết từng tính năng.

> **EN:** CLAUDE.md loads into every conversation, always. So if you want Claude to use TypeScript strict mode in this project, then put it in your CLAUDE.md file. Skills load on demand. When Claude matches a request, your PR review checklist doesn't need to be in the context when you're writing new code. It activates when you ask for a review. So use CLAUDE.md for project-wide standards that always apply, constraints like never modify the database schema, framework preferences, and coding style. Then use skills for task-specific expertise, knowledge that's only relevant sometimes, and detailed procedures that would clutter every conversation.

**VI:** CLAUDE.md luôn được nạp vào mọi cuộc hội thoại. Vì vậy, nếu bạn muốn Claude sử dụng chế độ TypeScript strict mode trong dự án này, hãy đặt quy định đó vào file CLAUDE.md. Ngược lại, skills được nạp theo nhu cầu. Khi Claude khớp một yêu cầu, danh sách kiểm tra review PR của bạn không cần phải nằm trong ngữ cảnh lúc bạn đang viết code mới; nó sẽ chỉ kích hoạt khi bạn yêu cầu review. Do đó, hãy dùng CLAUDE.md cho các tiêu chuẩn toàn dự án luôn được áp dụng, các ràng buộc như không bao giờ chỉnh sửa database schema, lựa chọn framework ưu tiên và quy chuẩn viết code. Sau đó, hãy dùng skills cho kiến thức chuyên môn theo từng tác vụ, những kiến thức chỉ liên quan ở một số thời điểm, và các quy trình chi tiết có thể làm rối mọi cuộc hội thoại.

> **EN:** Skills add knowledge to your current conversation. When a skill activates, its instructions join the existing context. Subagents run in a separate context. They receive a task, work on it independently, and return results. They're isolated from the main conversation. Use subagents when you want to delegate a task to a separate execution context. You need different tool access than the main conversation does. You want isolation between delegated work and your main context. Use skills when you want to enhance Claude's knowledge for the current task. The expertise applies throughout a conversation.

**VI:** Skills bổ sung kiến thức vào cuộc hội thoại hiện tại của bạn. Khi một skill kích hoạt, các chỉ dẫn của nó sẽ nhập vào ngữ cảnh đang có. Trong khi đó, subagents chạy trong một ngữ cảnh tách biệt. Chúng nhận một tác vụ, xử lý độc lập và trả về kết quả, hoàn toàn tách rời khỏi cuộc hội thoại chính. Hãy dùng subagents khi bạn muốn ủy quyền một tác vụ cho một ngữ cảnh thực thi tách biệt, khi bạn cần quyền truy cập công cụ khác với cuộc hội thoại chính, hoặc khi bạn muốn tách biệt giữa công việc được ủy quyền và ngữ cảnh chính. Còn hãy dùng skills khi bạn muốn tăng cường kiến thức cho Claude cho tác vụ hiện tại và khi chuyên môn đó được áp dụng xuyên suốt cuộc hội thoại.

> **EN:** Hooks fire on events. A hook might run a linter every time Claude saves a file, or validate input before certain tool calls. They're all event-driven, while skills, they're request-driven. They activate based on what you're asking. So use hooks for operations that should run on every file save, validation before specific tool calls, or automated side effects of Claude's actions. Then use skills for knowledge that informs how Claude handles requests, guidelines that affect Claude's reasoning.

**VI:** Hooks kích hoạt theo sự kiện. Một hook có thể chạy linter mỗi khi Claude lưu file, hoặc kiểm tra tính hợp lệ của dữ liệu đầu vào trước một số tool call nhất định. Tất cả chúng đều hoạt động theo sự kiện, trong khi skills lại hoạt động theo yêu cầu — chúng kích hoạt dựa trên nội dung bạn đang hỏi. Vì vậy, hãy dùng hooks cho các thao tác cần chạy mỗi khi lưu file, bước kiểm tra trước những tool call cụ thể, hoặc các tác vụ tự động đi kèm sau hành động của Claude. Còn hãy dùng skills cho những kiến thức định hướng cách Claude xử lý yêu cầu và các hướng dẫn tác động đến quá trình suy luận của Claude.

> **EN:** A typical setup might include a CLAUDE.md file for always-on project standards, skills for task-specific expertise, hooks for automated operations. Each handles its own specialty. Don't force everything into skills when another option fits best. You can use multiple at a time.

**VI:** Một cấu hình điển hình có thể bao gồm file CLAUDE.md cho các tiêu chuẩn dự án luôn được áp dụng, skills cho kiến thức chuyên môn theo từng tác vụ, và hooks cho các thao tác tự động. Mỗi tính năng đảm nhận thế mạnh riêng. Đừng cố ép mọi thứ vào skills khi một tùy chọn khác phù hợp nhất. Bạn có thể sử dụng nhiều tính năng cùng lúc.

> **EN:** Skills provide automatic task-specific expertise. CLAUDE.md is for always-on instructions. Subagents run in isolated contexts. Hooks fire on events. MCP provides external tools. Use skills when you have knowledge that Claude should apply automatically when the topic is relevant and combine them with other features for comprehensive customization.

**VI:** Skills cung cấp kiến thức chuyên môn tự động theo từng tác vụ. CLAUDE.md dành cho các chỉ dẫn luôn bật. Subagents chạy trong các ngữ cảnh tách biệt. Hooks kích hoạt theo sự kiện. MCP cung cấp các công cụ bên ngoài. Hãy dùng skills khi bạn có kiến thức mà Claude cần tự động áp dụng lúc chủ đề liên quan, và kết hợp chúng với các tính năng khác để tùy chỉnh toàn diện.
