# 9.3 — Claude Code in action
**Tiêu đề (VI):** Claude Code trong thực tế
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811
- **Bản tiếng Anh nguyên gốc:** [`03-claude-code-in-action.en.md`](./03-claude-code-in-action.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude Code isn't just a tool for writing code - it's designed to be your coding partner throughout an entire project lifecycle. From initial setup to deployment and maintenance, Claude can help with every step of software development.

**VI:** Claude Code không chỉ là một công cụ viết mã — nó được thiết kế để trở thành người bạn đồng hành lập trình của bạn trong suốt vòng đời dự án. Từ khâu thiết lập ban đầu cho đến triển khai và bảo trì, Claude có thể hỗ trợ mọi bước trong quy trình phát triển phần mềm.

## The /init Command
## Lệnh /init

> **EN:**
> When starting with a new project, the `/init` command is your first step. Claude Code will scan your codebase, noting project structure, dependencies, commands, and coding patterns. The findings get summarized in a `CLAUDE.md` file that Claude automatically reads in future conversations.

**VI:** Khi bắt đầu một dự án mới, lệnh `/init` chính là bước đầu tiên. Claude Code sẽ quét toàn bộ codebase của bạn, ghi nhận cấu trúc dự án, các dependency, các câu lệnh và những mẫu thiết kế mã nguồn (coding pattern). Những thông tin này sẽ được tổng hợp vào tệp `CLAUDE.md` để Claude tự động đọc trong các cuộc hội thoại sau này.

> **EN:**
> You can have multiple CLAUDE.md files for different scopes:

**VI:** Bạn có thể có nhiều tệp CLAUDE.md cho các phạm vi khác nhau:

> **EN:**
> - Project - checked into git, shared between engineers

**VI:** - Project - được đưa vào Git, dùng chung giữa các kỹ sư

> **EN:**
> - Local - not checked into git, your particular notes to Claude

**VI:** - Local - không đưa vào Git, chứa các ghi chú riêng của bạn dành cho Claude

> **EN:**
> - User - used across all projects

**VI:** - User - được dùng chung trên tất cả các dự án

> **EN:**
> When running `/init`, you can add special directions for areas you want Claude to focus on. You can also use the `#` shortcut to add quick notes that get appended to your CLAUDE.md file.

**VI:** Khi chạy `/init`, bạn có thể thêm các chỉ dẫn đặc biệt cho những phần mà bạn muốn Claude tập trung vào. Bạn cũng có thể dùng phím tắt `#` để thêm nhanh các ghi chú, nội dung này sẽ được nối vào cuối tệp CLAUDE.md của bạn.

## Common Workflows
## Các quy trình làm việc phổ biến

> **EN:**
> Claude works best as an effort multiplier. The more context and structure you provide, the better results you'll get. Here are two effective approaches:

**VI:** Claude phát huy hiệu quả tốt nhất như một công cụ khuếch đại nỗ lực của bạn. Bạn cung cấp càng nhiều ngữ cảnh (context) và cấu trúc rõ ràng, kết quả nhận lại càng chính xác. Dưới đây là hai phương pháp tiếp cận hiệu quả:

### Planning-First Workflow
### Quy trình ưu tiên lập kế hoạch (Planning-First Workflow)

> **EN:**
> This three-step approach works well for complex features:

**VI:** Cách tiếp cận gồm ba bước này rất phù hợp cho các tính năng phức tạp:

> **EN:**
> - Feed context into Claude - Find files relevant to your feature and ask Claude to read them

**VI:** - Cung cấp ngữ cảnh cho Claude - Tìm các tệp liên quan đến tính năng của bạn và yêu cầu Claude đọc chúng

> **EN:**
> - Tell Claude to plan a solution - Describe what you want built, but specifically ask Claude not to write code yet

**VI:** - Yêu cầu Claude lập kế hoạch giải pháp - Mô tả những gì bạn muốn xây dựng, nhưng đặc biệt dặn Claude chưa viết mã vội

> **EN:**
> - Ask Claude to implement the solution - Once you have a solid plan, Claude can write code based on the context and planning it already completed

**VI:** - Yêu cầu Claude triển khai giải pháp - Khi đã có một kế hoạch vững chắc, Claude có thể viết mã dựa trên ngữ cảnh và phần lập kế hoạch đã hoàn tất trước đó

> **EN:**
> For example, when building a document conversion tool, you might first ask Claude to examine existing tool examples and helper functions. Then ask it to plan out the implementation steps. Finally, request the actual code implementation.

**VI:** Ví dụ, khi xây dựng một công cụ chuyển đổi tài liệu, trước tiên bạn có thể yêu cầu Claude xem xét các ví dụ công cụ và hàm trợ giúp (helper function) hiện có. Sau đó yêu cầu nó lập kế hoạch chi tiết các bước triển khai. Cuối cùng, mới yêu cầu viết mã triển khai thực tế.

### Test-Driven Development Workflow
### Quy trình Phát triển hướng kiểm thử (Test-Driven Development Workflow)

> **EN:**
> This approach requires more upfront effort but dramatically increases Claude's effectiveness:

**VI:** Phương pháp này đòi hỏi nhiều công sức chuẩn bị ban đầu hơn nhưng giúp tăng đáng kể hiệu quả làm việc của Claude:

> **EN:**
> - Feed context into Claude - Share relevant files for your feature

**VI:** - Cung cấp ngữ cảnh cho Claude - Chia sẻ các tệp liên quan đến tính năng của bạn

> **EN:**
> - Ask Claude to think of test cases - Tell Claude specifically not to write any code yet

**VI:** - Yêu cầu Claude nghĩ ra các ca kiểm thử (test case) - Dặn rõ Claude chưa viết bất kỳ đoạn mã nào vội

> **EN:**
> - Ask Claude to implement those tests - Select only the tests that look relevant to your feature

**VI:** - Yêu cầu Claude viết các bài kiểm thử đó - Chỉ chọn những bài kiểm thử phù hợp với tính năng của bạn

> **EN:**
> - Ask Claude to write code that passes the tests - Claude will iterate on a solution until the tests pass

**VI:** - Yêu cầu Claude viết mã để vượt qua các bài kiểm thử - Claude sẽ lặp đi lặp lại quá trình điều chỉnh giải pháp cho đến khi toàn bộ bài kiểm thử đều đạt

> **EN:**
> This workflow helps ensure your code is robust and handles edge cases you might not have considered initially.

**VI:** Quy trình này giúp đảm bảo mã nguồn của bạn vững chắc và xử lý được những trường hợp biên (edge case) mà ban đầu có thể bạn chưa nghĩ tới.

## Practical Tips
## Mẹo thực hành

> **EN:**
> Claude can handle routine development tasks beyond just writing code. You can ask it to:

**VI:** Claude có thể xử lý các tác vụ phát triển thường ngày chứ không chỉ viết mã. Bạn có thể yêu cầu Claude:

> **EN:**
> - Set up project environments and install dependencies

**VI:** - Thiết lập môi trường dự án và cài đặt các dependency

> **EN:**
> - Stage and commit changes with descriptive commit messages

**VI:** - Stage và commit các thay đổi kèm theo thông điệp commit mô tả rõ ràng

> **EN:**
> - Run test suites and interpret results

**VI:** - Chạy bộ kiểm thử (test suite) và giải thích kết quả

> **EN:**
> - Clear conversation history with `/clear` to reset context

**VI:** - Xóa lịch sử hội thoại bằng `/clear` để đặt lại ngữ cảnh

> **EN:**
> Remember that Claude Code reads your CLAUDE.md file automatically, so any coding standards, project-specific notes, or architectural decisions you document there will influence all future interactions. This makes Claude increasingly effective as it learns more about your project's patterns and requirements.

**VI:** Hãy nhớ rằng Claude Code tự động đọc tệp CLAUDE.md của bạn, vì vậy bất kỳ tiêu chuẩn viết mã, ghi chú riêng cho dự án hoặc quyết định kiến trúc nào bạn ghi lại ở đó đều sẽ ảnh hưởng đến mọi tương tác về sau. Điều này giúp Claude ngày càng làm việc hiệu quả hơn khi nắm rõ hơn các mẫu thiết kế và yêu cầu của dự án.

#### Downloads
#### Tải xuống

> **EN:**
> - [app_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811) *(tải từ trang bài học)*

**VI:** - [app_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To get you some hands-on experience with Claude Code, I created a small project for us to work on. You should find the source for this project in a zip file attached to this lecture. I would encourage you to download this zip, extract its contents, and then start up your code editor inside of this new project directory. I've already opened up the project inside of my editor. Once you have the project open, you might be tempted to look through the project contents, and maybe go through a little bit of setup, which is described inside the readme file. But before you do, there's something important I would like you to understand about Claude Code. Claude Code is not a tool that is just going to write code for you. Naturally, it absolutely can, but that's not the only thing that Claude Code is about.

**VI [00:00]:** Để giúp bạn có trải nghiệm thực hành với Claude Code, tôi đã tạo sẵn một dự án nhỏ để chúng ta cùng làm việc. Bạn có thể tìm thấy mã nguồn của dự án này trong tệp zip đính kèm theo bài giảng. Tôi khuyến khích bạn tải tệp zip này về, giải nén nội dung, rồi mở trình soạn thảo mã nguồn của bạn ngay bên trong thư mục dự án mới này. Tôi đã mở sẵn dự án trong trình soạn thảo của mình rồi. Sau khi mở dự án, có thể bạn sẽ muốn xem qua các tệp bên trong và thực hiện một vài bước thiết lập được mô tả trong tệp readme. Nhưng trước khi làm vậy, có một điều quan trọng tôi muốn bạn hiểu về Claude Code. Claude Code không phải là một công cụ chỉ dùng để viết mã hộ bạn. Tất nhiên là nó hoàn toàn làm được điều đó, nhưng đó không phải là giá trị duy nhất mà Claude Code mang lại.

> **EN [00:39]:** Instead, you really want to view Claude Code as another engineer who's working on this project alongside you. Every task that you would normally go through on a normal project can really be fully delegated off to Claude. So this includes everything from initially setting up a project, to designing new features, to deployment, and to support. As we go through this project, we're going to leverage Claude heavily to aid us in various steps. We will use Claude to set up the project for us, to plan out a new feature, to write tests and code, and then later on, on a slightly different project, I'll show you how we can use Claude Code to automatically discover and fix errors in a production environment.

**VI [00:39]:** Thay vào đó, bạn hãy coi Claude Code như một kỹ sư khác đang cùng làm việc với mình trên dự án này. Mọi tác vụ bạn thường phải làm trong một dự án thông thường đều có thể giao phó hoàn toàn cho Claude. Điều này bao gồm mọi thứ từ khâu thiết lập dự án ban đầu, thiết kế tính năng mới, cho đến triển khai và hỗ trợ vận hành. Trong suốt quá trình thực hiện dự án này, chúng ta sẽ tận dụng tối đa Claude để hỗ trợ ở nhiều bước khác nhau. Chúng ta sẽ nhờ Claude thiết lập dự án, lên kế hoạch cho một tính năng mới, viết bài kiểm thử và viết mã, rồi sau đó trên một dự án hơi khác một chút, tôi sẽ chỉ cho bạn cách dùng Claude Code để tự động phát hiện và sửa lỗi trong môi trường production.

> **EN [01:16]:** So let's get to it. Back inside my editor, I'm going to open up my terminal, and then launch Claude Code inside there by executing Claude. Then, once I have this open, I'm going to put in my first directive to Claude. I'm going to ask it to read the contents of the README file, and go through any setup directions that are listed inside of here. I will ask Claude to read the contents of the README file and execute these setup directions listed in it. Claude will then use a variety of different tools to read that file and then execute a series of different commands. It will create a new virtual environment, activate the environment, and then install some dependencies. Once that is complete, we are going to run a command that will help Claude get a better understanding of our project.

**VI [01:16]:** Nào, hãy bắt tay vào làm thôi. Quay lại trình soạn thảo của tôi, tôi sẽ mở terminal lên và khởi chạy Claude Code bên trong đó bằng cách thực thi lệnh Claude. Sau khi mở lên, tôi sẽ đưa ra chỉ thị đầu tiên cho Claude. Tôi sẽ yêu cầu nó đọc nội dung tệp README và làm theo mọi hướng dẫn thiết lập được liệt kê trong đó. Tôi sẽ bảo Claude đọc nội dung tệp README và thực hiện các bước thiết lập có trong tệp. Khi đó, Claude sẽ sử dụng nhiều công cụ khác nhau để đọc tệp đó rồi chạy một loạt câu lệnh. Nó sẽ tạo một môi trường ảo (virtual environment) mới, kích hoạt môi trường đó và cài đặt các dependency cần thiết. Sau khi hoàn tất bước này, chúng ta sẽ chạy một lệnh giúp Claude hiểu rõ hơn về dự án của mình.

> **EN [01:57]:** We're going to do so by running the init command. This is a command that we're going to execute inside of Claude Code itself. When you execute this command, Claude will automatically scan your code base to understand your project's general architecture, coding style, and so on. Once complete, Claude will write all of its findings into a special file named Claude.md. Whenever we run Claude again in the future, this file will be automatically included as context. Just so you know, there are three different Claude files. Project, local, and user. We're going to see some references to these in a minute, so we'll discuss what they're all about then. Whenever you run this init command, you can also optionally add in some special directions for some areas for Claude to focus on.

**VI [01:57]:** Chúng ta sẽ làm điều đó bằng cách chạy lệnh init. Đây là một lệnh được thực thi ngay bên trong Claude Code. Khi bạn chạy lệnh này, Claude sẽ tự động quét codebase của bạn để nắm bắt kiến trúc tổng thể, phong cách viết mã (coding style) và nhiều thông tin khác của dự án. Sau khi hoàn tất, Claude sẽ ghi toàn bộ kết quả tìm được vào một tệp đặc biệt có tên là Claude.md. Mỗi khi chúng ta chạy lại Claude trong tương lai, tệp này sẽ tự động được đưa vào làm ngữ cảnh. Để bạn nắm rõ, có ba loại tệp Claude khác nhau: Project, local và user. Lát nữa chúng ta sẽ thấy chúng xuất hiện, và khi đó sẽ cùng bàn chi tiết xem từng loại dùng để làm gì. Bất cứ khi nào chạy lệnh init này, bạn cũng có thể tùy chọn thêm các chỉ dẫn đặc biệt về những phần bạn muốn Claude tập trung vào.

> **EN [02:38]:** So let's try this out right now and see what is generated for our project. I'm going to run the init command, and when I do, I'm going to pass in some special instructions. I'm going to ask Claude to include some detailed notes on defining MCP tools. Once it is all done, I'm going to take a look at the newly generated Claude.md file. So this is a summary of what Claude thinks of our code base. At the top, it will list out some important commands that it might need to run in the future. We'll get some listing around our coding style that we've used inside this project, and then as I specially requested, it also included some information around defining MCP tools. As I mentioned a moment ago, this file is going to be included as context for Claude in any follow-up request we make in the future.

**VI [02:38]:** Vậy hãy thử chạy ngay bây giờ để xem nó tạo ra gì cho dự án của chúng ta nhé. Tôi sẽ chạy lệnh init, và khi chạy tôi sẽ truyền vào một vài hướng dẫn đặc biệt. Tôi sẽ yêu cầu Claude ghi lại các chú thích chi tiết về cách định nghĩa các công cụ MCP (MCP tools). Sau khi hoàn tất, tôi sẽ mở tệp Claude.md vừa được tạo để kiểm tra. Đây chính là bản tóm tắt những gì Claude hiểu về codebase của chúng ta. Ở phần đầu, nó liệt kê một số lệnh quan trọng có thể cần chạy về sau. Tiếp theo là danh sách các quy chuẩn về phong cách viết mã đang dùng trong dự án này, và như tôi đã yêu cầu riêng, nó cũng bổ sung thông tin về việc định nghĩa các công cụ MCP. Như tôi đã đề cập lúc nãy, tệp này sẽ được đưa vào làm ngữ cảnh cho Claude trong mọi yêu cầu tiếp theo mà chúng ta gửi trong tương lai.

> **EN [03:19]:** Now, projects change over time. We might change our coding style or add in some additional commands. So if that ever happens, we can very easily manually edit this file, or we can choose to rerun the init command. If you rerun this command, Claude will update the contents of the Claude.md file. Finally, as a very small shortcut, we can put in a pound and then type in some specific note that we want to be appended into the contents of that file. So we can use this as a tool to give very specific small directions to Claude that will be included in all follow-up requests. So for me, I might add in a direction here that says something like always apply appropriate types to function arcs.

**VI [03:19]:** Theo thời gian, dự án chắc chắn sẽ thay đổi. Chúng ta có thể đổi phong cách viết mã hoặc bổ sung thêm các câu lệnh mới. Nếu điều đó xảy ra, bạn có thể dễ dàng chỉnh sửa thủ công tệp này, hoặc chọn chạy lại lệnh init. Nếu chạy lại lệnh này, Claude sẽ cập nhật nội dung của tệp Claude.md. Cuối cùng, có một phím tắt rất tiện lợi: chúng ta có thể gõ dấu thăng (`#`) rồi nhập ghi chú cụ thể mà bạn muốn nối thêm vào nội dung tệp đó. Nhờ vậy, ta có thể dùng nó như một cách để đưa ra những chỉ dẫn nhỏ, cụ thể cho Claude, và chúng sẽ được đính kèm vào tất cả các yêu cầu về sau. Chẳng hạn, ở đây tôi có thể thêm một chỉ dẫn đại loại như: luôn sử dụng kiểu dữ liệu phù hợp cho các tham số hàm (function args).

> **EN [04:01]:** If I run that, I'll then be asked where I want to add this little note. This is where we see that project memory, local memory, and user memory appear. In my case, this is a note that I want to be shared with everyone who is working on this project, so I will add it to project memory. Once I add that in, I can then check the contents of my Claude.md file, and either somewhere under a code style or perhaps at the very bottom, I'll probably see whatever note I just added in. At this point, we have added a new file to our project, and this project is being managed by Git. So normally, we would open up our terminal, stage this new file that we just created into Git and then commit those changes.

**VI [04:01]:** Khi chạy thao tác đó, hệ thống sẽ hỏi tôi muốn lưu ghi chú nhỏ này vào đâu. Đây chính là lúc các lựa chọn bộ nhớ project (project memory), bộ nhớ local (local memory) và bộ nhớ user (user memory) xuất hiện. Trong trường hợp của tôi, đây là ghi chú muốn chia sẻ với tất cả mọi người cùng làm việc trên dự án này, nên tôi sẽ thêm nó vào bộ nhớ project. Sau khi thêm xong, tôi có thể kiểm tra lại nội dung tệp Claude.md, và ở đâu đó dưới mục quy chuẩn mã nguồn hoặc có thể ở ngay cuối tệp, tôi sẽ thấy ghi chú mình vừa thêm vào. Đến bước này, chúng ta đã thêm một tệp mới vào dự án, và dự án này đang được quản lý bằng Git. Vì vậy thông thường, chúng ta sẽ mở terminal lên, stage tệp mới tạo này vào Git rồi commit các thay đổi đó.

> **EN [04:37]:** We could do all that manually, but it'd be a lot faster if we just ask Claude to do it for us. So I'll ask Claude to stage and commit all changes. Claude will then take a look at all the different changes we have made to the code base, write a descriptive commit message, and commit those files. Next up, I would like to show you some techniques for increasing Claude's effectiveness when writing code. We are going to add a new feature into this project. As a reminder, this project is a very small, very simple MCP server. We are going to ask Claude to add in a new tool to the server that will read a Word document or a PDF file and convert the contents to Markdown. Now, we absolutely could just type in directions for that to Claude, something like make a Word doc plus PDF file to Markdown conversion tool.

**VI [04:37]:** Chúng ta hoàn toàn có thể làm tất cả những việc đó thủ công, nhưng sẽ nhanh hơn nhiều nếu nhờ Claude thực hiện giúp. Vì vậy, tôi sẽ yêu cầu Claude stage và commit toàn bộ các thay đổi. Sau đó, Claude sẽ xem xét tất cả những thay đổi chúng ta đã thực hiện trong codebase, viết một commit message mô tả rõ ràng rồi commit các file đó. Tiếp theo, tôi muốn giới thiệu cho bạn một số kỹ thuật giúp tăng hiệu quả của Claude khi viết code. Chúng ta sẽ thêm một tính năng mới vào dự án này. Nhắc lại một chút, dự án này là một MCP server rất nhỏ và đơn giản. Chúng ta sẽ yêu cầu Claude bổ sung một tool mới vào server để đọc tài liệu Word hoặc file PDF và chuyển đổi nội dung sang Markdown. Tất nhiên, chúng ta hoàn toàn có thể chỉ gõ thẳng yêu cầu cho Claude, đại loại như: tạo một tool chuyển đổi tài liệu Word và file PDF sang Markdown.

> **EN [05:21]:** But before doing that, I want you to know that we can dramatically increase the effectiveness of Claude by putting in a little bit more effort. So let me show you how. Think of Claude code as being an effort multiplier. If you put a little effort into how you direct Claude, you will get back significantly better results. I'm going to show you two different workflows, two different ways of instructing Claude on how to approach a task. Both of these workflows require a little bit of effort on your side, but they allow Claude to tackle much more complex problems. In this first workflow, we're going to go through three distinct steps. First, we're going to identify some areas of our code base that we know are relevant to a feature that we are trying to work on.

**VI [05:21]:** Nhưng trước khi làm vậy, tôi muốn bạn biết rằng chúng ta có thể nâng cao đáng kể hiệu quả của Claude chỉ bằng cách đầu tư thêm một chút công sức. Hãy để tôi chỉ cho bạn cách làm. Hãy coi Claude Code như một công cụ khuếch đại nỗ lực: nếu bạn bỏ ra một chút công sức vào cách định hướng cho Claude, bạn sẽ nhận lại kết quả tốt hơn rõ rệt. Tôi sẽ giới thiệu cho bạn hai quy trình làm việc khác nhau, tức là hai cách khác nhau để hướng dẫn Claude tiếp cận một tác vụ. Cả hai quy trình này đều đòi hỏi bạn bỏ ra thêm một chút công sức, nhưng đổi lại chúng giúp Claude giải quyết được những bài toán phức tạp hơn nhiều. Trong quy trình đầu tiên này, chúng ta sẽ đi qua ba bước riêng biệt. Đầu tiên, chúng ta sẽ xác định một số khu vực trong codebase mà mình biết là có liên quan đến tính năng đang muốn phát triển.

> **EN [06:02]:** We're then going to ask Claude to specifically read and analyze those files. Second, we're going to tell Claude about the feature we want to build and ask it to plan out a solution. So the steps will actually go through to implement whatever feature or problem you're trying to solve. And then finally, after Claude has gone through that planning step, we will ask Claude to actually implement these solution. Let me show you how we would do this for our particular feature of adding in some new document conversion tool. So first, I'm going to go through my code base and identify some different relevant files. You'll notice there is a tools directory and inside there is a math.py file. This is an example of a tool that has already been put together.

**VI [06:02]:** Sau đó, chúng ta sẽ yêu cầu Claude đọc và phân tích cụ thể các file đó. Thứ hai, chúng ta sẽ mô tả cho Claude tính năng muốn xây dựng và yêu cầu Claude lập kế hoạch giải pháp — tức là các bước cụ thể sẽ thực hiện để triển khai tính năng hoặc giải quyết vấn đề mà bạn đang đặt ra. Và cuối cùng, sau khi Claude đã hoàn thành bước lập kế hoạch đó, chúng ta mới yêu cầu Claude bắt tay vào triển khai giải pháp. Hãy để tôi minh họa cách áp dụng quy trình này cho tính năng thêm mới một tool chuyển đổi tài liệu. Trước tiên, tôi sẽ rà soát codebase của mình và xác định một số file liên quan. Bạn sẽ thấy có một thư mục tools và bên trong có file math.py. Đây là ví dụ về một tool đã được xây dựng hoàn chỉnh từ trước.

> **EN [06:41]:** So this might be some file that is relevant for the feature that we are trying to build just because it gives Claude a better idea of how to author a tool. Second, we might ask Claude to take a look at the document.py file, which includes a very helpful function, binary document to markdown. So this will take in some amount of binary data and convert it to markdown. So we can tell Claude to take a look at these files and Claude will get a better idea of how to write a tool in the first place and then how to actually do the conversion. So I'm going to add in some instructions to Claude and ask it to just read the contents of those files. Next, I'm going to ask Claude to plan out the implementation of a new tool called document path to markdown, which will take in a path to a PDF or Word document, read the file, convert the contents to markdown and return the result.

**VI [06:41]:** Vì vậy, đây có thể là một file hữu ích cho tính năng chúng ta sắp xây dựng, đơn giản vì nó giúp Claude hình dung rõ hơn cách viết một tool. Thứ hai, chúng ta có thể yêu cầu Claude xem qua file document.py, trong đó có một hàm rất hữu ích là binary document to markdown. Hàm này sẽ nhận vào một lượng dữ liệu nhị phân và chuyển đổi sang Markdown. Như vậy, khi bảo Claude xem các file này, Claude sẽ nắm được cả cách viết một tool ngay từ đầu lẫn cách thực hiện việc chuyển đổi. Vì thế, tôi sẽ nhập thêm hướng dẫn và chỉ yêu cầu Claude đọc nội dung của những file đó. Tiếp theo, tôi sẽ yêu cầu Claude lập kế hoạch triển khai một tool mới tên là document path to markdown, với nhiệm vụ nhận đường dẫn tới một file PDF hoặc tài liệu Word, đọc file, chuyển đổi nội dung sang Markdown rồi trả về kết quả.

> **EN [07:28]:** I'm also going to tell Claude specifically to just plan the feature out and not to write any code just yet. In response, Claude is going to give us a pretty well detailed plan that's going to go through a couple of different steps that will be required to implement this entire thing. Finally, I

**VI [07:28]:** Tôi cũng sẽ dặn rõ Claude rằng chỉ lập kế hoạch cho tính năng này thôi và chưa viết bất kỳ dòng code nào vội. Đáp lại, Claude sẽ đưa ra cho chúng ta một bản kế hoạch khá chi tiết, đi qua một vài bước cần thiết để triển khai trọn vẹn toàn bộ tính năng. Cuối cùng, tôi
