# 1.2 — Creating a subagent
**Tiêu đề (VI):** Tạo một subagent
- **Khóa học:** Introduction to subagents · **Chương 1:** Introduction to subagents
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent
- **Bản tiếng Anh nguyên gốc:** [`02-creating-a-subagent.en.md`](./02-creating-a-subagent.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude Code comes with built-in subagents, but you can also create your
> own. Custom subagents specialize in specific tasks -- like reviewing code,
> writing tests, or checking documentation. They are defined as markdown
> files with YAML frontmatter that tell Claude when to use the subagent and
> how the subagent should behave.

**VI:** Claude Code đi kèm các subagent tích hợp sẵn, nhưng bạn cũng có thể tự tạo subagent riêng. Các subagent tùy chỉnh chuyên xử lý những tác vụ cụ thể -- như review code, viết test hoặc kiểm tra tài liệu. Chúng được định nghĩa dưới dạng các file markdown có phần YAML frontmatter để hướng dẫn Claude khi nào nên dùng subagent và subagent đó cần hoạt động như thế nào.

## Creating a Subagent
## Tạo một Subagent

> **EN:**
> The easiest way to create a subagent is to ask Claude to write it for you. Describe the subagent you want and where to save it, and Claude writes the file. The video and the first three screenshots in this lesson show the `/agents` wizard, which was removed in Claude Code v2.1.198. The subagent file and its fields are unchanged, so you still choose a scope, tools, a model, and a color. Include those choices in your request.

**VI:** Cách dễ nhất để tạo một subagent là nhờ Claude viết giúp bạn. Hãy mô tả subagent bạn muốn cùng vị trí lưu file, và Claude sẽ tạo file đó cho bạn. Video và ba ảnh chụp màn hình đầu tiên trong bài học này minh họa trình hướng dẫn `/agents`, tính năng đã bị gỡ bỏ trong Claude Code v2.1.198. File subagent và các trường cấu hình vẫn giữ nguyên, nên bạn vẫn cần chọn phạm vi (scope), các công cụ, model và màu sắc. Hãy đưa những lựa chọn đó vào yêu cầu của bạn.

> **EN:**
> First, choose the scope of your subagent. A file in `.claude/agents/` is project-level, and a file in `~/.claude/agents/` is user-level:

**VI:** Đầu tiên, hãy chọn phạm vi (scope) cho subagent của bạn. File nằm trong `.claude/agents/` có phạm vi cấp dự án (project-level), còn file trong `~/.claude/agents/` có phạm vi cấp người dùng (user-level):

> **EN:**
> - **Project-level** -- available only in the current project

**VI:** - **Cấp dự án (Project-level)** -- chỉ khả dụng trong dự án hiện tại

> **EN:**
> - **User-level** -- shared across all projects on your machine

**VI:** - **Cấp người dùng (User-level)** -- được dùng chung trên tất cả các dự án trên máy của bạn

> **EN:**
> Next, you can choose how to create it. You can write the configuration manually, but the recommended approach is to let Claude generate it for you. Just describe what you want the subagent to do, and Claude will produce a name, description, and system prompt based on your input.

**VI:** Tiếp theo, bạn có thể chọn cách tạo subagent. Bạn có thể tự viết cấu hình thủ công, nhưng cách được khuyến nghị là để Claude tự động tạo cho bạn. Chỉ cần mô tả những gì bạn muốn subagent thực hiện, Claude sẽ dựa vào đó để tạo ra tên, phần mô tả và system prompt phù hợp.

![](https://academy.claude.com/assets/media/a82911f1b12df018d76a39f0b345bbfc036fd606e14b9483bedcaa0728bad8eb.png)

## Customizing Tools
## Tùy chỉnh Công cụ

> **EN:**
> During creation, you get the chance to customize which tools the subagent can access. The tool categories include:

**VI:** Trong quá trình tạo, bạn có thể tùy chỉnh những công cụ nào mà subagent được phép truy cập. Các nhóm công cụ bao gồm:

> **EN:**
> - Read-only tools

**VI:** - Các công cụ chỉ đọc (Read-only tools)

> **EN:**
> - Edit tools

**VI:** - Các công cụ chỉnh sửa (Edit tools)

> **EN:**
> - Execution tools

**VI:** - Các công cụ thực thi (Execution tools)

> **EN:**
> - MCP tools

**VI:** - Các công cụ MCP (MCP tools)

> **EN:**
> - Other tools

**VI:** - Các công cụ khác

![](https://academy.claude.com/assets/media/f9660a7b9f4877a691c9b1ebc6c941bc05ab26915887b78c170e02608d9ed0c5.png)

> **EN:**
> Think about what your subagent actually needs. A code reviewer probably does not need edit tools -- it should read and analyze code, not change it. However, you might want to keep execution tools enabled so it can more easily identify pending changes.

**VI:** Hãy cân nhắc những gì subagent của bạn thực sự cần. Một subagent chuyên review code có lẽ sẽ không cần đến các công cụ chỉnh sửa -- nó chỉ nên đọc và phân tích code chứ không sửa đổi code. Tuy nhiên, bạn có thể muốn bật các công cụ thực thi để subagent dễ dàng xác định các thay đổi đang chờ xử lý (pending changes) hơn.

## Choosing a Model and Color
## Chọn Model và Màu sắc

> **EN:**
> After configuring tools, you select which Claude model powers the subagent. Your options include:

**VI:** Sau khi cấu hình công cụ, bạn sẽ chọn model Claude vận hành subagent. Các tùy chọn bao gồm:

> **EN:**
> - **Haiku** -- best for fast, lightweight tasks

**VI:** - **Haiku** -- phù hợp nhất cho các tác vụ nhanh, nhẹ

> **EN:**
> - **Sonnet** -- a good middle ground between speed and depth

**VI:** - **Sonnet** -- lựa chọn cân bằng tốt giữa tốc độ và độ chuyên sâu

> **EN:**
> - **Opus** -- best for complex analysis

**VI:** - **Opus** -- phù hợp nhất cho các phân tích phức tạp

> **EN:**
> - **Inherit** -- uses whatever model your main conversation is running

**VI:** - **Inherit** -- sử dụng cùng model đang chạy trong cuộc hội thoại chính của bạn

> **EN:**
> Finally, you pick a color. This shows up in the UI so you can quickly tell which subagent is active. It is a small touch, but it helps when you have multiple subagents running.

**VI:** Cuối cùng, bạn chọn một màu sắc. Màu này hiển thị trên UI giúp bạn nhanh chóng nhận biết subagent nào đang hoạt động. Đây chỉ là một chi tiết nhỏ, nhưng rất hữu ích khi bạn chạy nhiều subagent cùng lúc.

![](https://academy.claude.com/assets/media/7683fa4f41735f99fdbe5f735f7d2e274aeef6157cf040b76f2e5e5ce7e36e0d.png)

## The Config File
## File Cấu hình

> **EN:**
> Once creation is complete, the subagent config file is saved in the folder for the scope you chose (for a project-level subagent, typically `.claude/agents/your-agent-name.md`). Here is what a typical subagent config looks like:

**VI:** Sau khi tạo xong, file cấu hình subagent được lưu vào thư mục tương ứng với phạm vi bạn đã chọn (với subagent cấp dự án, thường là `.claude/agents/your-agent-name.md`). Dưới đây là cấu trúc một file cấu hình subagent điển hình:

```markdown
---
name: code-quality-reviewer
description: Use this agent when you need to review recently written or modified code for quality, security, and best practice compliance.
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch
model: sonnet
color: purple
---

You are an expert code reviewer specializing in quality assurance, security best practices, and
adherence to project standards. Your role is to thoroughly examine recently written or modified code
and identify issues that could impact reliability, security, maintainability, or performance.

```

> **EN:**
> Let's break down each field:

**VI:** Hãy cùng phân tích từng trường:

> **EN:**
> - **`name`** -- A unique identifier for the subagent. This is how you reference it, either by asking Claude directly or by typing `@agent-code-quality-reviewer` in your message.

**VI:** - **`name`** -- Định danh duy nhất cho subagent. Đây là cách bạn tham chiếu đến nó, bằng cách yêu cầu trực tiếp Claude hoặc gõ `@agent-code-quality-reviewer` trong tin nhắn của bạn.

> **EN:**
> - **`description`** -- Controls when Claude decides to use the subagent. This must be a single line (use escaped newline characters `\n` if you need breaks). You can include example conversations here to help Claude understand when delegation is appropriate.

**VI:** - **`description`** -- Quy định khi nào Claude quyết định sử dụng subagent. Trường này phải nằm trên một dòng (dùng ký tự xuống dòng đã escape `\\n` nếu bạn cần ngắt dòng). Bạn có thể thêm các đoạn hội thoại ví dụ vào đây để giúp Claude hiểu khi nào nên ủy thác tác vụ.

> **EN:**
> - **`tools`** -- Lists which tools the subagent can access. Claude fills this in from your request, but you can edit the list here at any time.

**VI:** - **`tools`** -- Liệt kê các công cụ mà subagent có quyền truy cập. Claude sẽ điền danh sách này dựa trên yêu cầu của bạn, nhưng bạn có thể chỉnh sửa lại bất cứ lúc nào.

> **EN:**
> - **`model`** -- Specifies which Claude model to use: an alias (`sonnet`, `opus`, `haiku`, or `fable`), a full model ID such as `claude-sonnet-5`, or `inherit`.

**VI:** - **`model`** -- Chỉ định model Claude nào sẽ được sử dụng: tên gọi tắt (`sonnet`, `opus`, `haiku`, hoặc `fable`), một model ID đầy đủ như `claude-sonnet-5`, hoặc `inherit`.

> **EN:**
> - **`color`** -- The UI color for identifying the subagent.

**VI:** - **`color`** -- Màu sắc trên UI dùng để nhận diện subagent.

## System Prompts
## System Prompt

> **EN:**
> The body of the markdown file (everything below the YAML frontmatter) is the system prompt. This is where you give the subagent its instructions: what it should focus on, how it should analyze things, and how it should report findings back to the main agent.

**VI:** Phần nội dung chính của file markdown (toàn bộ phần bên dưới YAML frontmatter) chính là system prompt. Đây là nơi bạn cung cấp chỉ dẫn cho subagent: nó cần tập trung vào điều gì, phân tích mọi thứ ra sao, và báo cáo kết quả lại cho agent chính như thế nào.

> **EN:**
> A well-written system prompt is the difference between a useful subagent and one that misses the point. Be specific about what the subagent should look for and how it should structure its output.

**VI:** Một system prompt được viết tốt sẽ tạo nên sự khác biệt giữa một subagent hữu ích và một subagent làm việc lạc hướng. Hãy nêu cụ thể những gì subagent cần tìm kiếm và cách nó nên cấu trúc kết quả đầu ra.

## Making Claude Use Your Subagent Automatically
## Để Claude Tự động Sử dụng Subagent của Bạn

> **EN:**
> If you want Claude to delegate tasks to the subagent without you explicitly asking, include the word **"proactively"** in the description field. For example:

**VI:** Nếu bạn muốn Claude tự động ủy thác tác vụ cho subagent mà không cần bạn yêu cầu trực tiếp, hãy thêm từ **"proactively"** (chủ động) vào trường description. Ví dụ:

```yaml
description: Proactively suggest running this agent after major code changes...

```

> **EN:**
> You can also add example conversations to the description to help Claude understand specific scenarios where the subagent should be used. The more concrete your examples, the better Claude gets at knowing when to delegate.

**VI:** Bạn cũng có thể thêm các đoạn hội thoại ví dụ vào phần description để giúp Claude hiểu rõ những tình huống cụ thể cần dùng đến subagent. Ví dụ của bạn càng cụ thể, Claude càng nhận biết chính xác khi nào nên ủy thác.

## Testing Your Subagent
## Kiểm thử Subagent của Bạn

> **EN:**
> After creating your subagent, test it by making some code changes and asking Claude to review them. If the `agents` folder didn't exist when your session started, restart Claude Code first to load the new subagent.

**VI:** Sau khi tạo subagent, hãy kiểm thử nó bằng cách thực hiện một vài thay đổi code và yêu cầu Claude review. Nếu thư mục `agents` chưa tồn tại khi bạn bắt đầu phiên làm việc, hãy khởi động lại Claude Code trước để nạp subagent mới.

![](https://academy.claude.com/assets/media/85a257e79af4d77a19515d552f217afbeb33ff0438cc0924a0df31dcbb35c605.png)

> **EN:**
> If the subagent is not being used when you expect it to be, go back and check the description. Adding more specific examples and trigger scenarios helps Claude understand when to delegate work to your subagent.

**VI:** Nếu subagent không được sử dụng vào lúc bạn kỳ vọng, hãy quay lại kiểm tra trường description. Việc bổ sung thêm các ví dụ và kịch bản kích hoạt cụ thể hơn sẽ giúp Claude hiểu khi nào cần ủy thác công việc cho subagent của bạn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: From 0:28, the video creates the subagent in the /agents wizard, which was removed in Claude Code v2.1.198. Ask Claude to write the subagent file instead. The file and its fields are unchanged. The video also says the description must be on a single line. It can span several lines. The words in brackets, at 2:10, correct what the video says.

**VI:** Đính chính: Từ 0:28, video hướng dẫn tạo subagent bằng trình hướng dẫn /agents, tính năng đã bị gỡ bỏ trong Claude Code v2.1.198. Thay vào đó, hãy yêu cầu Claude viết file subagent giúp bạn. File và các trường cấu hình vẫn không thay đổi. Video cũng nói rằng description phải nằm trên một dòng. Thực tế nó có thể trải dài trên nhiều dòng. Phần chữ trong ngoặc vuông ở phút 2:10 đã đính chính lại nội dung trong video.

> **EN:** In the previous video, we covered what subagents are and how they work. Claude Code includes built-in subagents, but you can also create your own subagents as specialized in certain tasks.

**VI:** Trong video trước, chúng ta đã tìm hiểu subagent là gì và cách chúng hoạt động. Claude Code có sẵn các subagent tích hợp, nhưng bạn cũng có thể tự tạo các subagent riêng chuyên xử lý những tác vụ nhất định.

> **EN:** Custom subagents are markdown files with YAML front matter. These markdown files contain configuration that helps Claude understand when to use this subagent and provides directions to the subagent itself. Now the easiest way to create a subagent is with the /agents command. This panel is the main interface for managing your subagents.

**VI:** Các subagent tùy chỉnh là những file markdown có phần YAML frontmatter. Các file markdown này chứa cấu hình giúp Claude hiểu khi nào nên dùng subagent này, đồng thời cung cấp chỉ dẫn cho chính subagent đó. Hiện tại, cách dễ nhất để tạo một subagent là dùng lệnh /agents. Bảng điều khiển này là giao diện chính để quản lý các subagent của bạn.

> **EN:** Once here, select Create New Agent. You'll then be asked if you want to create a subagent for the current project or a subagent that will be shared between all of the projects on your machine. Next, you can create a subagent manually, but we recommend using Claude Code to automatically generate it for you.

**VI:** Khi vào đây, hãy chọn Create New Agent. Tiếp theo, bạn sẽ được hỏi muốn tạo subagent cho dự án hiện tại hay một subagent dùng chung giữa tất cả các dự án trên máy của bạn. Sau đó, bạn có thể tạo subagent thủ công, nhưng chúng tôi khuyến nghị để Claude Code tự động tạo giúp bạn.

> **EN:** Our first subagent will be a code reviewer. I'll ask Claude to make a subagent that reviews code quality and security issues. Claude will use your input to generate a name, description, and system prompt for the subagent. We'll see those in a moment, but before we do, we get the opportunity to customize the tools that this subagent has access to.

**VI:** Subagent đầu tiên của chúng ta sẽ là một chuyên gia review code. Tôi sẽ yêu cầu Claude tạo một subagent chuyên kiểm tra chất lượng code và các vấn đề bảo mật. Claude sẽ sử dụng nội dung bạn nhập để tạo ra tên, phần mô tả và system prompt cho subagent. Chúng ta sẽ xem các phần đó ngay sau đây, nhưng trước hết, chúng ta có thể tùy chỉnh các công cụ mà subagent này được phép truy cập.

> **EN:** Now given that our subagent is only responsible for reviewing code, you might decide to disallow tools for editing. But I'll leave an execution to allow the subagent to more easily identify pending changes. Next you'll be prompted to select the model that powers the subagent. And finally, a color. This color is used in the UI to help you better identify the subagent. And it also just adds a little bit of personal flair.

**VI:** Vì subagent của chúng ta chỉ chịu trách nhiệm review code, bạn có thể chọn không cấp quyền cho các công cụ chỉnh sửa. Tuy nhiên, tôi sẽ giữ lại công cụ thực thi để subagent dễ dàng xác định các thay đổi đang chờ xử lý hơn. Tiếp theo, bạn sẽ được nhắc chọn model vận hành subagent. Và cuối cùng là chọn màu sắc. Màu này được dùng trên UI giúp bạn nhận diện subagent dễ hơn, đồng thời cũng tạo thêm chút dấu ấn cá nhân.

> **EN:** Now at the summary window, we see that the subagent config file will be saved into my current project at this path. Now let's open up that file to get a better idea of what's going on.

**VI:** Tại cửa sổ tóm tắt, chúng ta thấy file cấu hình subagent sẽ được lưu vào dự án hiện tại theo đường dẫn này. Giờ hãy mở file đó lên để xem chi tiết bên trong có gì.

> **EN:** The name field is a unique identifier. This is how you reference the subagent either by asking Claude directly or using @agent code quality reviewer in your message. The description controls when Claude decides to use the subagent. The description [can stay on a single line, as it does here, or span several indented lines after a | character]. Notice that there are escaped new line characters in there. If you want Claude to use the subagent automatically more often, add in the word proactively to the description. You can also add example conversations to help Claude understand when it should be using the subagent.

**VI:** Trường name là một định danh duy nhất. Đây là cách bạn tham chiếu đến subagent, bằng cách hỏi trực tiếp Claude hoặc dùng @agent code quality reviewer trong tin nhắn của bạn. Trường description quy định khi nào Claude quyết định sử dụng subagent. Phần description [có thể nằm trên một dòng như ở đây, hoặc trải dài trên nhiều dòng thụt lề sau ký tự |]. Lưu ý rằng trong đó có các ký tự xuống dòng đã được escape. Nếu bạn muốn Claude tự động dùng subagent thường xuyên hơn, hãy thêm từ proactively vào phần description. Bạn cũng có thể thêm các đoạn hội thoại ví dụ để giúp Claude hiểu khi nào nên dùng subagent này.

> **EN:** The tools field lists which tools the subagent can access. The list of tools will match the tools we granted access to during the agent generation. But you can further edit the list of tools in this file if you want.

**VI:** Trường tools liệt kê những công cụ mà subagent có thể truy cập. Danh sách này sẽ khớp với các công cụ chúng ta đã cấp quyền trong quá trình tạo agent. Nhưng bạn vẫn có thể chỉnh sửa thêm danh sách công cụ ngay trong file này nếu muốn.

> **EN:** The model field specifies which Claude model to use. Sonnet, Opus, Haiku, or Inherit. Use Haiku for fast tasks. Opus for complex analysis. And Sonnet if you need something between the two. Inherit will use the same model as your main conversation.

**VI:** Trường model chỉ định model Claude nào được dùng: Sonnet, Opus, Haiku hoặc Inherit. Dùng Haiku cho các tác vụ nhanh, Opus cho các phân tích phức tạp, và Sonnet nếu bạn cần sự cân bằng giữa hai mức đó. Inherit sẽ dùng cùng model với cuộc hội thoại chính của bạn.

> **EN:** The body of the file contains the system prompt that is given to the subagent. The system prompt will provide guidance to the subagent, helping it understand how to complete its task and how it should return information back to the main agent.

**VI:** Phần nội dung chính của file chứa system prompt được cung cấp cho subagent. System prompt sẽ định hướng cho subagent, giúp nó hiểu cách hoàn thành tác vụ và cách trả thông tin về lại cho agent chính.

> **EN:** Now, for the fun part, after creating your subagent, test it by making some code changes and asking Claude to review them. If the subagent isn't being used when you expect, check your description. Adding more specific examples helps Claude understand when to delegate.

**VI:** Giờ đến phần thú vị nhất: sau khi tạo subagent, hãy kiểm thử nó bằng cách thực hiện một vài thay đổi code và yêu cầu Claude review. Nếu subagent không được dùng vào lúc bạn mong đợi, hãy kiểm tra lại phần description. Việc thêm các ví dụ cụ thể hơn sẽ giúp Claude hiểu khi nào cần ủy thác tác vụ.
