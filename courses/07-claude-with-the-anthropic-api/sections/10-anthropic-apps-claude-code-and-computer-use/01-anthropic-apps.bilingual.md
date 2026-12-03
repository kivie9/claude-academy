# 10.1 — Anthropic apps
**Tiêu đề (VI):** Các ứng dụng của Anthropic
- **Khóa học:** Building with the Claude API · **Chương 10:** Anthropic apps - Claude Code and computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287787
- **Bản tiếng Anh nguyên gốc:** [`01-anthropic-apps.en.md`](./01-anthropic-apps.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> In this module, we'll explore two powerful applications built by Anthropic: Claude Code and Computer Use. These aren't just useful tools on their own - they're perfect examples of AI agents in action. By understanding how they work, you'll get a solid foundation for building your own agents later.

**VI:** Trong học phần này, chúng ta sẽ khám phá hai ứng dụng mạnh mẽ do Anthropic xây dựng: Claude Code và Computer Use. Đây không chỉ là những công cụ hữu ích tự thân, mà còn là những ví dụ điển hình về cách AI agent hoạt động trong thực tế. Việc hiểu rõ cơ chế vận hành của chúng sẽ giúp bạn có nền tảng vững chắc để tự xây dựng các agent của riêng mình sau này.

## Our Plan
## Kế hoạch của chúng ta

> **EN:**
> We'll follow a progression that builds your understanding step by step:

**VI:** Chúng ta sẽ đi theo lộ trình từng bước để giúp bạn nắm vững kiến thức:

> **EN:**
> - Claude Code - Start with this agentic coding assistant that runs in your terminal

**VI:** - Claude Code - Bắt đầu với trợ lý lập trình agentic chạy ngay trong terminal của bạn

> **EN:**
> - Computer Use - Explore this set of tools that lets Claude interact with desktop applications

**VI:** - Computer Use - Khám phá bộ công cụ cho phép Claude tương tác với các ứng dụng trên máy tính (desktop)

> **EN:**
> - Agents - Understand what makes these applications successful as agents

**VI:** - Agents - Hiểu rõ yếu tố nào giúp các ứng dụng này vận hành hiệu quả như những agent

## Claude Code
## Claude Code

> **EN:**
> Claude Code is a terminal-based coding assistant that can help you with various programming tasks. Think of it as having Claude available right in your command line, ready to:

**VI:** Claude Code là một trợ lý lập trình hoạt động trên terminal, có thể hỗ trợ bạn giải quyết nhiều tác vụ lập trình khác nhau. Hãy hình dung bạn có ngay Claude trên dòng lệnh (command line), luôn sẵn sàng để:

> **EN:**
> - Edit files and fix bugs

**VI:** - Chỉnh sửa file và sửa lỗi (bug)

> **EN:**
> - Answer coding questions

**VI:** - Giải đáp các câu hỏi về lập trình

> **EN:**
> - Help with development workflows

**VI:** - Hỗ trợ các quy trình phát triển phần mềm

> **EN:**
> We'll walk through the complete setup process and then use Claude Code on a small sample project so you can see exactly how it operates in practice.

**VI:** Chúng ta sẽ cùng đi qua toàn bộ quy trình cài đặt, sau đó sử dụng Claude Code trên một dự án mẫu nhỏ để bạn thấy chính xác cách công cụ này vận hành trong thực tế.

## Computer Use
## Computer Use

> **EN:**
> Computer Use takes Claude's capabilities much further. It's a collection of tools that allow Claude to interact with a full desktop computer environment. This means Claude can:

**VI:** Computer Use đưa năng lực của Claude tiến xa hơn nhiều. Đây là một tập hợp các công cụ cho phép Claude tương tác với toàn bộ môi trường máy tính desktop. Điều này có nghĩa là Claude có thể:

> **EN:**
> - Access websites and browse the internet

**VI:** - Truy cập các trang web và duyệt internet

> **EN:**
> - Interact with desktop applications

**VI:** - Tương tác với các ứng dụng desktop

> **EN:**
> - Perform tasks that require visual interface navigation

**VI:** - Thực hiện các tác vụ đòi hỏi điều hướng giao diện trực quan

> **EN:**
> This dramatically expands what's possible compared to text-only interactions.

**VI:** Điều này mở rộng đáng kể những gì mô hình có thể làm được so với các tương tác chỉ dùng văn bản thuần túy.

## Why These Matter for Agents
## Vì sao những ứng dụng này quan trọng đối với Agents

> **EN:**
> Both Claude Code and Computer Use serve as excellent case studies for understanding agents. They demonstrate key principles that make agents effective:

**VI:** Cả Claude Code và Computer Use đều là những ví dụ thực tiễn xuất sắc để tìm hiểu về agent. Chúng minh họa các nguyên lý cốt lõi tạo nên một agent hiệu quả:

> **EN:**
> - Tool integration and usage

**VI:** - Tích hợp và sử dụng công cụ (tool)

> **EN:**
> - Multi-step task execution

**VI:** - Thực thi tác vụ nhiều bước

> **EN:**
> - Environmental interaction

**VI:** - Tương tác với môi trường

> **EN:**
> - Autonomous problem-solving

**VI:** - Tự chủ giải quyết vấn đề

> **EN:**
> By examining these real-world implementations, you'll gain insights into what makes Claude Code and Computer Use successful, which will inform your own agent development work.

**VI:** Thông qua việc phân tích các triển khai thực tế này, bạn sẽ hiểu sâu sắc điều gì làm nên thành công của Claude Code và Computer Use — từ đó áp dụng trực tiếp vào quá trình phát triển agent của riêng bạn.

> **EN:**
> Let's start with the setup process for Claude Code in the next section.

**VI:** Hãy bắt đầu với quy trình cài đặt Claude Code trong phần tiếp theo.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module, we're going to take a look at two applications that have been built and deployed by Anthropic. They are Claude code and computer use. Claude code is a terminal-based coding assistant. I'm going to help you go through the setup process and then we're going to use Claude code on a very small sample project to understand exactly how it works. After that, we're going to take a look at computer use. Computer use is a set of tools that dramatically expands Claude's capabilities. Both Claude code and computer use are extremely useful in their own right, but there's another reason that we're going to discuss them. You see, Claude code and computer use are perfect examples of agents. And once we understand how they work, we'll be much better prepared to understand what agents are and how to build an effective agent. So let's go through the setup process of Claude code in the next video.

**VI [00:00]:** Trong học phần này, chúng ta sẽ tìm hiểu hai ứng dụng đã được Anthropic xây dựng và triển khai, đó là Claude Code và Computer Use. Claude Code là một trợ lý lập trình hoạt động trên terminal. Tôi sẽ hướng dẫn bạn đi qua quy trình cài đặt, sau đó chúng ta sẽ sử dụng Claude Code trên một dự án mẫu rất nhỏ để hiểu chính xác cách nó hoạt động. Tiếp theo, chúng ta sẽ tìm hiểu về Computer Use. Computer Use là một tập hợp các công cụ giúp mở rộng vượt bậc khả năng của Claude. Cả Claude Code và Computer Use đều cực kỳ hữu ích tự thân, nhưng còn một lý do nữa khiến chúng ta phân tích chúng: Claude Code và Computer Use là những ví dụ hoàn hảo về agent. Và một khi hiểu được cách chúng vận hành, chúng ta sẽ có sự chuẩn bị tốt hơn nhiều để nắm bắt bản chất của agent cũng như cách xây dựng một agent hiệu quả. Vậy hãy cùng bắt đầu quy trình cài đặt Claude Code trong video tiếp theo nhé.
