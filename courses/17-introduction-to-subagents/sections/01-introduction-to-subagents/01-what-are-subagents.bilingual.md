# 1.1 — What are subagents?
**Tiêu đề (VI):** Subagent là gì?
- **Khóa học:** Introduction to subagents · **Chương 1:** Introduction to subagents
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-subagents/what-are-subagents
- **Bản tiếng Anh nguyên gốc:** [`01-what-are-subagents.en.md`](./01-what-are-subagents.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Subagents are specialized assistants that Claude Code can delegate tasks
> to. Think of them as focused helpers: each one runs in its own conversation
> context window, does its work, and returns a summary to the main thread.
> The intermediate steps -- all the file reads, searches, and tool calls --
> stay isolated and never clutter your main conversation.

**VI:** Subagent là các trợ lý chuyên biệt mà Claude Code có thể giao việc.
Hãy hình dung chúng như những trợ thủ tập trung vào một nhiệm vụ riêng: mỗi subagent chạy trong một context window (cửa sổ ngữ cảnh) hội thoại độc lập, tự hoàn thành công việc rồi trả về bản tóm tắt cho luồng chính.
Các bước trung gian — toàn bộ thao tác đọc file, tìm kiếm và tool call — đều được tách biệt hoàn toàn và không làm rối cuộc trò chuyện chính của bạn.

## Why Subagents Matter
## Tại sao Subagent lại quan trọng

> **EN:**
> Every time you chat with Claude Code, you're adding to the main context window. Every tool call, every file read, every search result gets stored there. That space is finite, and once it fills up, Claude starts losing track of earlier parts of the conversation.

**VI:** Mỗi lần trò chuyện với Claude Code, bạn đều đang nạp thêm dữ liệu vào context window chính. Mọi tool call, mọi lần đọc file và mọi kết quả tìm kiếm đều được lưu ở đó. Không gian này có giới hạn, và một khi đầy, Claude sẽ bắt đầu quên mất các phần trước đó của cuộc hội thoại.

> **EN:**
> Subagents solve this by spinning up a separate context window. The subagent's starting context includes:

**VI:** Subagent giải quyết vấn đề này bằng cách khởi tạo một context window riêng biệt. Ngữ cảnh ban đầu của subagent bao gồm:

> **EN:**
> - **A custom system prompt** from your configuration file that defines the subagent's role and behavior

**VI:** - **Một system prompt tùy chỉnh** từ file cấu hình của bạn để định nghĩa vai trò và hành vi cho subagent

> **EN:**
> - **A task description** written by the parent agent based on what you asked for

**VI:** - **Một mô tả tác vụ** do agent cha viết dựa trên yêu cầu của bạn

> **EN:**
> The subagent then works on its own. It reads files, runs searches, edits code -- whatever it needs to do. When it's done, only a summary comes back to your main conversation. Claude Code saves the rest of the subagent's conversation in a separate transcript file.

**VI:** Sau đó, subagent sẽ tự thực hiện công việc: đọc file, tìm kiếm, chỉnh sửa code — bất cứ thao tác nào cần thiết. Khi hoàn tất, chỉ có bản tóm tắt được gửi về cuộc trò chuyện chính của bạn. Claude Code sẽ lưu phần còn lại của hội thoại subagent trong một file bản ghi (transcript) riêng.

> **EN:**
> This means your main context stays clean. You get the answer without all the noise of the journey it took to find it. The tradeoff is that your main conversation doesn't see how the subagent reached its conclusions.

**VI:** Nhờ vậy, ngữ cảnh chính của bạn luôn gọn gàng. Bạn nhận được câu trả lời mà không bị nhiễu bởi toàn bộ quá trình tìm kiếm. Đánh đổi lại là cuộc trò chuyện chính sẽ không thấy được cách subagent đi đến kết luận đó.

## A Practical Example
## Một ví dụ thực tế

> **EN:**
> Say you're exploring an unfamiliar codebase and you want to know which service handles refunds. Without a subagent, Claude might read 15 files, run several searches, and trace through multiple function calls. All of that fills your context window, even though you only needed one fact.

**VI:** Giả sử bạn đang tìm hiểu một codebase mới và muốn biết service nào xử lý việc hoàn tiền. Nếu không có subagent, Claude có thể phải đọc 15 file, chạy nhiều lượt tìm kiếm và lần theo hàng loạt lời gọi hàm. Tất cả những dữ liệu đó sẽ lấp đầy context window của bạn, dù thứ bạn cần chỉ là một thông tin duy nhất.

> **EN:**
> With a subagent, the experience is much cleaner. You ask the question, the Explore subagent spins up, does all that digging in its own context, and hands back a focused answer.

**VI:** Với subagent, trải nghiệm sẽ gọn gàng hơn nhiều. Bạn đặt câu hỏi, subagent Explore sẽ khởi chạy, thực hiện toàn bộ việc tra cứu trong ngữ cảnh riêng và trả về một câu trả lời đúng trọng tâm.

> **EN:**
> Your main context window only records the question and the summary -- not the 15 files that were read along the way.

**VI:** Context window chính của bạn chỉ lưu lại câu hỏi và bản tóm tắt — chứ không phải 15 file đã được đọc trong quá trình đó.

## Built-in Subagents
## Các Subagent tích hợp sẵn

> **EN:**
> Claude Code ships with several built-in subagents you can use right away:

**VI:** Claude Code đi kèm một số subagent tích hợp sẵn để bạn sử dụng ngay:

> **EN:**
> - **General purpose subagent** -- for multi-step tasks that require both exploration and action

**VI:** - **General purpose subagent** — dành cho các tác vụ nhiều bước đòi hỏi cả khám phá thông tin lẫn thực thi hành động

> **EN:**
> - **Explore** -- for fast searching and navigation of codebases

**VI:** - **Explore** — dành cho việc tìm kiếm và điều hướng nhanh trong codebase

> **EN:**
> - **Plan** -- used during plan mode for research and analysis of your codebase before presenting a plan

**VI:** - **Plan** — được sử dụng trong Plan mode để nghiên cứu và phân tích codebase trước khi trình bày kế hoạch

## Custom Subagents
## Subagent tùy chỉnh

> **EN:**
> Beyond the built-in options, you can create your own subagents with custom system prompts and tool access. This lets you define specialized agents tailored to your workflow -- a code reviewer, a test writer, a documentation generator, or anything else you need.

**VI:** Ngoài các tùy chọn tích hợp sẵn, bạn có thể tự tạo subagent với system prompt và quyền truy cập công cụ tùy chỉnh. Điều này giúp bạn định nghĩa các agent chuyên biệt phù hợp với quy trình làm việc của mình — như chuyên gia review code, viết test, tạo tài liệu, hay bất kỳ vai trò nào bạn cần.

## Key Takeaways
## Điểm chính cần nhớ

> **EN:**
> Subagents give you three main benefits:

**VI:** Subagent mang lại cho bạn ba lợi ích chính:

> **EN:**
> - They break work into focused pieces, letting each subagent concentrate on a specific task

**VI:** - Chia nhỏ công việc thành các phần tập trung, giúp từng subagent chuyên tâm vào một nhiệm vụ cụ thể

> **EN:**
> - They keep your main context window clean by isolating all the intermediate work

**VI:** - Giữ cho context window chính luôn gọn gàng bằng cách cô lập toàn bộ quá trình xử lý trung gian

> **EN:**
> - They bring back just the information you need as a concise summary

**VI:** - Chỉ trả về đúng thông tin bạn cần dưới dạng bản tóm tắt súc tích

> **EN:**
> Whether you're using the built-in subagents or creating your own, they're a practical way to get more out of longer Claude Code sessions. The less noise in your main context, the longer and more effectively you can work.

**VI:** Dù sử dụng các subagent tích hợp sẵn hay tự tạo mới, chúng đều là giải pháp thiết thực giúp bạn khai thác tối đa các phiên làm việc dài với Claude Code. Ngữ cảnh chính càng ít nhiễu, bạn càng làm việc được lâu và hiệu quả hơn.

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
