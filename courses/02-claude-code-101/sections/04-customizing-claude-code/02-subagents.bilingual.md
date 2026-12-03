# 4.2 — Subagents
**Tiêu đề (VI):** Subagents
- **Khóa học:** Claude Code 101 · **Chương 4:** Customizing Claude Code
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/subagents
- **Bản tiếng Anh nguyên gốc:** [`02-subagents.en.md`](./02-subagents.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Subagents
### Subagents

> **EN:**
> Claude can delegate tasks to subagents that break them down and run
> component tasks in parallel, improving your context management. Each
> subagent operates in its own isolated context window.

**VI:** Claude có thể giao việc cho các subagent để chia nhỏ và chạy song song các tác vụ thành phần, giúp bạn quản lý ngữ cảnh hiệu quả hơn. Mỗi subagent hoạt động trong một context window (cửa sổ ngữ cảnh) độc lập riêng.

## How It Works
## Cách hoạt động

> **EN:**
> Managing context in Claude Code is important. A lot of the context window gets consumed by things like tool calls exploring your codebase or running web searches for research. What Claude discovers during that exploration isn't always relevant to the main feature you're developing.

**VI:** Quản lý ngữ cảnh trong Claude Code rất quan trọng. Phần lớn context window thường bị tiêu tốn bởi những tác vụ như các tool call khám phá codebase hoặc tìm kiếm trên web để nghiên cứu. Không phải mọi thông tin Claude tìm thấy trong quá trình khám phá đó đều liên quan đến tính năng chính bạn đang phát triển.

> **EN:**
> This is where subagents come in. Claude spawns a subagent to handle a task like "explore this codebase for me." The subagent runs in parallel with its own context window, does all the exploration work, and once finished, summarizes its findings and returns that summary back to Claude.

**VI:** Đây chính là lúc subagent phát huy tác dụng. Claude sẽ khởi tạo một subagent để xử lý các tác vụ kiểu như "hãy khám phá codebase này giúp tôi". Subagent chạy song song với context window riêng, thực hiện toàn bộ công việc khám phá, rồi sau khi hoàn tất sẽ tóm tắt kết quả tìm được và trả bản tóm tắt đó về cho Claude.

> **EN:**
> The result: you get the answer you were looking for, without the entire journey it took to get there cluttering your main context.

**VI:** Kết quả là bạn nhận được câu trả lời mình cần mà không làm ngữ cảnh chính bị rối bởi toàn bộ quá trình tìm kiếm trước đó.

## Creating Your Own Subagent
## Tự tạo Subagent riêng

> **EN:**
> Subagents are defined in Markdown files with YAML frontmatter. The easiest way to get started is to let Claude generate one for you. Describe the subagent you want and where to save it:

**VI:** Subagent được định nghĩa trong các file Markdown có phần YAML frontmatter. Cách đơn giản nhất để bắt đầu là để Claude tự tạo giúp bạn. Hãy mô tả subagent bạn muốn và nơi lưu file:

> **EN:**
> Create a code-reviewer subagent in .claude/agents/ that reviews code for bugs and readability. Make it read-only.

**VI:** Tạo một subagent tên code-reviewer trong .claude/agents/ chuyên rà soát bug và mức độ dễ đọc của code. Thiết lập quyền chỉ đọc (read-only).

> **EN:**
> [Open in Claude Code](claude://code/new?q=Create%20a%20code-reviewer%20subagent%20in%20.claude%2Fagents%2F%20that%20reviews%20code%20for%20bugs%20and%20readability.%20Make%20it%20read-only.)

**VI:** [Mở trong Claude Code](claude://code/new?q=Create%20a%20code-reviewer%20subagent%20in%20.claude%2Fagents%2F%20that%20reviews%20code%20for%20bugs%20and%20readability.%20Make%20it%20read-only.)

> **EN:**
> A subagent in `.claude/agents/` works in the current project, and one in `~/.claude/agents/` works in all your projects. If the folder you chose didn't exist when your session started, restart Claude Code to load the new subagent.

**VI:** Một subagent đặt trong `.claude/agents/` sẽ hoạt động cho dự án hiện tại, còn đặt trong `~/.claude/agents/` sẽ áp dụng cho mọi dự án của bạn. Nếu thư mục bạn chọn chưa tồn tại khi phiên làm việc bắt đầu, hãy khởi động lại Claude Code để tải subagent mới.

> **EN:**
> Claude will generate a name, description, and prompt for the subagent. This also tells Claude when to call the subagent based on the prompts you give it.

**VI:** Claude sẽ tạo tên, mô tả và prompt cho subagent. Thông tin này cũng giúp Claude biết khi nào nên gọi subagent dựa trên các prompt bạn nhập vào.

## Further Customization
## Tùy chỉnh nâng cao

> **EN:**
> Subagents can be customized further. Here are some highlights:

**VI:** Bạn có thể tùy chỉnh subagent sâu hơn nữa. Dưới đây là một vài điểm nổi bật:

> **EN:**
> - **Persistent memory** lets your subagent retain memory across conversations. This is great if you're using it consistently on the same projects.

**VI:** - **Bộ nhớ bền vững (Persistent memory)** cho phép subagent lưu giữ trí nhớ qua nhiều cuộc hội thoại. Tính năng này rất hữu ích nếu bạn dùng subagent đó thường xuyên trên cùng các dự án.

> **EN:**
> - **Preload skills** into subagents by adding the `skills` key and listing skills by name. Note that unlike skills in your main conversation, the entire skill is loaded into context here.

**VI:** - **Tải sẵn skill (Preload skills)** vào subagent bằng cách thêm khóa `skills` và liệt kê tên các skill. Lưu ý rằng không giống với skill trong cuộc hội thoại chính, toàn bộ nội dung skill ở đây sẽ được nạp thẳng vào ngữ cảnh.

## Recap
## Tóm tắt

> **EN:**
> Keeping your context window clean is one of the best ways to stay productive with Claude Code. With subagents, you can run an agent in the background to handle the heavy lifting and return just the answer to your main context window.

**VI:** Giữ cho context window gọn sạch là một trong những cách hiệu quả nhất để duy trì năng suất với Claude Code. Nhờ subagent, bạn có thể chạy một agent ở chế độ nền để xử lý các tác vụ nặng và chỉ trả về kết quả cuối cùng cho context window chính.

> **EN:**
> **Want to go deeper?** Check out our dedicated course: [Introduction to subagents](https://academy.claude.com/courses/introduction-to-subagents)

**VI:** **Bạn muốn tìm hiểu sâu hơn?** Hãy xem khóa học chuyên đề của chúng tôi: [Giới thiệu về subagents](https://academy.claude.com/courses/introduction-to-subagents)

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Subagents are specialized assistants that Claude Code can delegate tasks to. Each subagent runs in its own conversation context window with a custom system prompt that you define. When finished, it returns a summary to the main thread while all the intermediate work stays isolated.

**VI:** Subagent là những trợ lý chuyên biệt mà Claude Code có thể giao việc. Mỗi subagent chạy trong một context window hội thoại riêng với system prompt tùy chỉnh do bạn định nghĩa. Khi hoàn thành, nó trả về một bản tóm tắt cho luồng chính, còn toàn bộ quá trình xử lý trung gian đều được tách biệt hoàn toàn.

> **EN:** One of the main advantages of subagents is that they help manage context window usage. When you chat with Claude Code, you're adding context to the main context window. Every tool call and its results gets stored in this main context window. And so when Claude uses a subagent, a separate window starts. The subagent receives two inputs: a custom system prompt from your configuration file, and a task description written by the parent or parent agent based on what you ask for.

**VI:** Một trong những lợi ích lớn nhất của subagent là giúp kiểm soát mức sử dụng context window. Khi bạn trò chuyện với Claude Code, bạn đang nạp thêm ngữ cảnh vào context window chính. Mọi tool call cùng kết quả của nó đều được lưu trong context window chính này. Vì vậy, khi Claude dùng subagent, một cửa sổ tách biệt sẽ được mở ra. Subagent nhận hai đầu vào: một system prompt tùy chỉnh từ file cấu hình của bạn, và một mô tả tác vụ do agent cha viết dựa trên yêu cầu của bạn.

> **EN:** The subagent then works autonomously. When it reads files, edits files, or uses tools, none of these will appear in the main conversation. Just a summary is returned back. The entire subagent conversation then gets completely discarded.

**VI:** Sau đó, subagent sẽ tự động làm việc. Khi nó đọc file, chỉnh sửa file hay dùng các tool, không có thao tác nào trong số đó xuất hiện ở cuộc hội thoại chính. Chỉ duy nhất bản tóm tắt được trả về, rồi toàn bộ cuộc hội thoại của subagent sẽ bị loại bỏ hoàn toàn.

> **EN:** Consider a task like investigating how the payment system works in an unfamiliar code base. Maybe you're trying to use Claude Code to figure out which service handles refunds. Well, without a subagent, Claude might read 15 files, run several searches, and trace through multiple function calls. All of that context fills your context window even if you only needed one single fact: which service handles refunds. With a subagent, you get the answer without the journey. The subagent explores, discovers the answer, and returns a focused summary keeping your main context clean. But the main window loses visibility into how the subagent reaches its conclusions and what it discovered along the way.

**VI:** Hãy thử hình dung một tác vụ như tìm hiểu cách hệ thống thanh toán hoạt động trong một codebase lạ. Có thể bạn đang dùng Claude Code để xác định xem service nào xử lý hoàn tiền. Nếu không có subagent, Claude có thể phải đọc 15 file, chạy nhiều lượt tìm kiếm và lần theo hàng loạt lời gọi hàm. Tất cả lượng ngữ cảnh đó sẽ lấp đầy context window của bạn dù bạn chỉ cần một thông tin duy nhất: service nào xử lý hoàn tiền. Với subagent, bạn nhận được câu trả lời mà không phải gánh toàn bộ quá trình dò tìm. Subagent tự khám phá, tìm ra đáp án và trả về bản tóm tắt cô đọng, giúp ngữ cảnh chính luôn gọn gàng. Tuy nhiên, cửa sổ chính sẽ không nhìn thấy quá trình subagent đi đến kết luận cũng như những gì nó đã phát hiện dọc đường.

> **EN:** Claude Code includes several built-in subagents that you can use immediately, like the general purpose subagent—use for multi-step tasks that require both exploration and action. The explore subagent—use for fast searching of code bases. The plan subagent—use during plan mode for research and analysis of your code base before presenting a plan. And you can also create your own subagents with custom system prompts and tool access.

**VI:** Claude Code tích hợp sẵn một số subagent để bạn dùng ngay, chẳng hạn như general purpose subagent — dùng cho các tác vụ nhiều bước đòi hỏi cả khám phá lẫn hành động; explore subagent — dùng để tìm kiếm nhanh trong codebase; plan subagent — dùng trong Plan mode để nghiên cứu và phân tích codebase trước khi đưa ra kế hoạch. Ngoài ra, bạn cũng có thể tự tạo các subagent riêng với system prompt và quyền truy cập tool tùy chỉnh.

> **EN:** Subagents let Claude Code break work into focused pieces, keep your main context window clean, and bring back just what you need. Whether you're using the built-in ones or creating your own, they're a practical way to get more out of longer Claude Code sessions.

**VI:** Subagent cho phép Claude Code chia công việc thành các phần trọng tâm, giữ cho context window chính gọn sạch và chỉ mang về đúng những gì bạn cần. Dù sử dụng các subagent dựng sẵn hay tự tạo, đây đều là cách thực tế giúp bạn khai thác hiệu quả hơn các phiên làm việc dài với Claude Code.
