# 10.3 — Claude Code in action
**Tiêu đề (VI):** Claude Code trong thực tế
- **Khóa học:** Building with the Claude API · **Chương 10:** Anthropic apps - Claude Code and computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287805
- **Bản tiếng Anh nguyên gốc:** [`03-claude-code-in-action.en.md`](./03-claude-code-in-action.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude Code isn't just a tool for writing code - it's designed to work alongside you throughout every phase of a software project. Think of it as another engineer on your team who can handle everything from initial setup to deployment and support.

**VI:** Claude Code không chỉ là một công cụ viết code — nó được thiết kế để đồng hành cùng bạn trong suốt mọi giai đoạn của một dự án phần mềm. Hãy xem nó như một kỹ sư khác trong đội ngũ của bạn, có thể đảm nhận mọi việc từ thiết lập ban đầu đến triển khai và hỗ trợ.

## The /init Command
## Lệnh /init

> **EN:**
> When you start working with Claude Code on a project, the first thing you'll want to do is run the `/init` command. This tells Claude to scan your entire codebase and understand your project's structure, dependencies, coding style, and architecture.

**VI:** Khi bạn bắt đầu làm việc với Claude Code trên một dự án, việc đầu tiên bạn nên làm là chạy lệnh `/init`. Lệnh này yêu cầu Claude quét toàn bộ codebase để nắm được cấu trúc dự án, các gói phụ thuộc (dependencies), phong cách viết code và kiến trúc hệ thống.

> **EN:**
> Claude summarizes everything it learns in a special file called `CLAUDE.md`. This file automatically gets included as context in all future conversations, so Claude remembers important details about your project.

**VI:** Claude tổng hợp mọi thứ nó học được vào một tệp đặc biệt tên là `CLAUDE.md`. Tệp này sẽ tự động được đưa vào làm ngữ cảnh (context) trong mọi cuộc hội thoại sau đó, giúp Claude ghi nhớ những chi tiết quan trọng về dự án của bạn.

> **EN:**
> You can have multiple CLAUDE.md files for different scopes:

**VI:** Bạn có thể có nhiều tệp CLAUDE.md cho các phạm vi khác nhau:

> **EN:**
> - Project - Shared between all engineers working on the project

**VI:** - Project - Được chia sẻ giữa tất cả các kỹ sư cùng làm việc trên dự án

> **EN:**
> - Local - Your personal notes that aren't checked into git

**VI:** - Local - Các ghi chú cá nhân của bạn, không được đưa vào git

> **EN:**
> - User - Used across all your projects

**VI:** - User - Được sử dụng xuyên suốt tất cả các dự án của bạn

> **EN:**
> When running `/init`, you can add special directions for areas you want Claude to focus on. The generated file will include build commands, coding guidelines, and project-specific patterns that Claude should follow.

**VI:** Khi chạy `/init`, bạn có thể thêm các chỉ dẫn riêng cho những phần mà bạn muốn Claude tập trung vào. Tệp được tạo ra sẽ bao gồm các lệnh build, quy chuẩn viết code và các mẫu thiết kế đặc thù của dự án mà Claude cần tuân theo.

> **EN:**
> You can also quickly add notes to your CLAUDE.md file using the `#` command. For example, typing `# Always use descriptive variable names` will prompt you to add this guideline to your project, local, or user memory.

**VI:** Bạn cũng có thể thêm nhanh ghi chú vào tệp CLAUDE.md bằng lệnh `#`. Ví dụ, nhập `# Always use descriptive variable names` sẽ mở lời nhắc để bạn thêm quy chuẩn này vào bộ nhớ project, local hoặc user.

## Common Workflows
## Các quy trình làm việc phổ biến

> **EN:**
> Claude works best when you approach it as an effort multiplier. The more context and structure you provide, the better results you'll get. Here's the most effective workflow:

**VI:** Claude hoạt động hiệu quả nhất khi bạn xem nó như một công cụ nhân rộng năng suất. Bạn cung cấp càng nhiều ngữ cảnh và cấu trúc rõ ràng, kết quả nhận được sẽ càng tốt. Dưới đây là quy trình hiệu quả nhất:

### Step 1: Feed Context into Claude
### Bước 1: Cung cấp ngữ cảnh cho Claude

> **EN:**
> Before asking Claude to build something, identify files in your codebase that are relevant to the feature you want to create. Ask Claude to read and analyze these files first. This gives Claude examples of your coding patterns and existing functionality it can build upon.

**VI:** Trước khi yêu cầu Claude xây dựng một tính năng mới, hãy xác định các tệp trong codebase có liên quan đến tính năng đó. Yêu cầu Claude đọc và phân tích các tệp này trước. Điều này cung cấp cho Claude ví dụ về phong cách viết code và các chức năng sẵn có mà nó có thể kế thừa để phát triển tiếp.

### Step 2: Tell Claude to Plan a Solution
### Bước 2: Yêu cầu Claude lập kế hoạch giải pháp

> **EN:**
> Instead of jumping straight to implementation, ask Claude to think through the problem and create a plan. Tell Claude specifically not to write any code yet - just focus on the approach and steps needed.

**VI:** Thay vì nhảy thẳng vào phần triển khai, hãy yêu cầu Claude suy nghĩ thấu đáo về bài toán và lập một kế hoạch. Chỉ dẫn cụ thể cho Claude là chưa viết bất kỳ dòng code nào vội — chỉ tập trung vào hướng tiếp cận và các bước cần thực hiện.

### Step 3: Ask Claude to Implement the Solution
### Bước 3: Yêu cầu Claude triển khai giải pháp

> **EN:**
> Once you have a solid plan, ask Claude to implement it. Claude will write code based on the context and planning work you've already done together.

**VI:** Khi đã có một kế hoạch vững chắc, hãy yêu cầu Claude triển khai nó. Claude sẽ viết code dựa trên ngữ cảnh và phần lập kế hoạch mà bạn và nó đã thống nhất trước đó.

## Test-Driven Development Workflow
## Quy trình phát triển hướng kiểm thử (Test-Driven Development)

> **EN:**
> For even better results, you can use a test-driven approach:

**VI:** Để đạt kết quả tốt hơn nữa, bạn có thể áp dụng hướng tiếp cận phát triển hướng kiểm thử (test-driven):

> **EN:**
> - Feed context into Claude - Same as before, show Claude relevant files

**VI:** - Cung cấp ngữ cảnh cho Claude - Tương tự như trước, cho Claude xem các tệp liên quan

> **EN:**
> - Ask Claude to think of test cases - Have Claude brainstorm what tests would validate your new feature

**VI:** - Yêu cầu Claude nghĩ ra các test case - Để Claude đề xuất các bài kiểm thử nhằm xác thực tính năng mới của bạn

> **EN:**
> - Ask Claude to implement those tests - Select the most relevant tests and have Claude write them

**VI:** - Yêu cầu Claude triển khai các bài kiểm thử đó - Chọn ra những bài kiểm thử phù hợp nhất và để Claude viết chúng

> **EN:**
> - Ask Claude to write code that passes the tests - Claude will iterate on the implementation until all tests pass

**VI:** - Yêu cầu Claude viết code vượt qua các bài kiểm thử - Claude sẽ lặp đi lặp lại quá trình triển khai cho đến khi toàn bộ test đều pass

> **EN:**
> This approach often produces more robust code because Claude has clear success criteria to work toward.

**VI:** Cách tiếp cận này thường tạo ra mã nguồn chắc chắn hơn vì Claude có tiêu chí thành công rõ ràng để hướng tới.

## Practical Example
## Ví dụ thực tế

> **EN:**
> Here's how these workflows look in practice. Let's say you want to add a document conversion tool to an existing project:

**VI:** Dưới đây là hình dung về cách các quy trình này vận hành trong thực tế. Giả sử bạn muốn thêm một công cụ chuyển đổi tài liệu vào một dự án sẵn có:

```
// First, ask Claude to read relevant files
> Read the math.py and document.py files

// Then ask for planning (not implementation)
> Plan to implement document_path_to_markdown tool:
1. Create a function that:
   - Takes a file path parameter
   - Validates the file exists
   - Determines file type from extension
   - Reads binary data from file
   - Leverages existing binary_document_to_markdown function
   - Returns markdown string
2. Add appropriate documentation
3. Register the tool with MCP server
4. Add tests

// Finally, ask for implementation
> Implement the plan
```

> **EN:**
> Claude will then create the function, update the necessary files, write tests, and even run the test suite to verify everything works correctly.

**VI:** Sau đó, Claude sẽ tạo hàm, cập nhật các tệp cần thiết, viết bài kiểm thử và thậm chí chạy bộ kiểm thử (test suite) để xác minh mọi thứ hoạt động chính xác.

## Additional Commands
## Các lệnh bổ sung

> **EN:**
> Claude Code includes several helpful commands:

**VI:** Claude Code tích hợp một số lệnh hữu ích:

> **EN:**
> - `/clear` - Clears conversation history and resets context

**VI:** - `/clear` - Xóa lịch sử hội thoại và đặt lại ngữ cảnh

> **EN:**
> - `/init` - Scans codebase and creates CLAUDE.md documentation

**VI:** - `/init` - Quét codebase và tạo tài liệu CLAUDE.md

> **EN:**
> - `#` - Adds notes to your CLAUDE.md file

**VI:** - `#` - Thêm ghi chú vào tệp CLAUDE.md của bạn

> **EN:**
> Claude can also handle routine development tasks like staging and committing changes to git, running tests, and managing dependencies. Instead of switching between your editor and terminal, you can ask Claude to handle these tasks while you focus on the bigger picture.

**VI:** Claude cũng có thể xử lý các tác vụ phát triển thường nhật như stage và commit thay đổi lên git, chạy test và quản lý các gói phụ thuộc. Thay vì phải chuyển qua lại giữa trình soạn thảo code và terminal, bạn có thể yêu cầu Claude xử lý các tác vụ này trong khi bạn tập trung vào bức tranh tổng thể.

> **EN:**
> The key to success with Claude Code is remembering that it's designed to be a collaborative partner, not just a code generator. The more context and structure you provide, the more effectively Claude can help you build and maintain your projects.

**VI:** Chìa khóa thành công với Claude Code là ghi nhớ rằng nó được thiết kế để trở thành một cộng sự phối hợp cùng bạn, chứ không chỉ là một công cụ sinh code. Bạn cung cấp càng nhiều ngữ cảnh và cấu trúc, Claude càng hỗ trợ bạn xây dựng và bảo trì dự án hiệu quả hơn.

#### Downloads
#### Tải xuống

> **EN:**
> - [app_starter.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287805) *(tải từ trang bài học)*

**VI:** - [app_starter.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287805) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To get you some hands-on experience with Claude Code, I created a small project for us to work on. You should find the source for this project in a zip file attached to this lecture. I would encourage you to download this zip, extract its contents, and then start up your code editor inside of this new project directory. I've already opened up the project inside of my editor. And once you have the project open, you might be tempted to look through the project contents and maybe go through a little bit of setup which is described inside the ReadMe file. But before you do, there's something important I would like you to understand about Claude Code. Claude Code is not a tool that is just going to write code for you. Naturally, it absolutely can, but that's not the only thing that Claude Code is about. Instead, you really want to view Claude Code as another engineer who's working on this project alongside you. Every task that you would normally go through on a normal project can really be fully delegated off to Claude. So this includes everything from initially setting up a project to designing new features, to deployment, and to support.

**VI [00:00]:** Để giúp bạn có trải nghiệm thực hành trực tiếp với Claude Code, tôi đã tạo một dự án nhỏ để chúng ta cùng làm việc. Bạn có thể tìm thấy mã nguồn của dự án này trong tệp zip đính kèm theo bài giảng. Tôi khuyến khích bạn tải tệp zip này về, giải nén nội dung, rồi mở trình soạn thảo code của bạn ngay bên trong thư mục dự án mới này. Tôi đã mở sẵn dự án trong trình soạn thảo của mình rồi. Sau khi mở dự án, có thể bạn sẽ muốn xem qua nội dung bên trong và thực hiện một vài bước thiết lập được mô tả trong tệp ReadMe. Nhưng trước khi làm vậy, có một điều quan trọng tôi muốn bạn hiểu về Claude Code. Claude Code không phải là một công cụ chỉ dùng để viết code cho bạn. Tất nhiên nó hoàn toàn có thể làm điều đó, nhưng đó không phải là giá trị duy nhất của Claude Code. Thay vào đó, bạn nên xem Claude Code như một kỹ sư khác đang cùng làm việc trên dự án này với mình. Mọi tác vụ mà bạn thường làm trong một dự án thông thường đều có thể giao phó hoàn toàn cho Claude. Điều này bao gồm mọi thứ từ thiết lập dự án ban đầu, thiết kế tính năng mới, cho đến triển khai và hỗ trợ vận hành.

> **EN [00:58]:** As we go through this project, we're going to leverage Claude heavily to aid us in various steps. We will use Claude to set up the project for us, to plan out a new feature, to write tests and code, and then later on, on a slightly different project, I'll show you how we can use Claude Code to automatically discover and fix errors in a production environment. So let's get to it. Back inside my editor, I'm going to open up my terminal and then launch Claude Code inside there by executing Claude. Then once I have this open, I'm going to put in my first directive to Claude. I'm going to ask it to read the contents of the ReadMe file and go through any setup directions that are listed inside of here. I will ask Claude to read the contents of the ReadMe file and execute these setup directions listed in it. Claude will then use a variety of different tools to read that file and then execute a series of different commands. It will create a new virtual environment, activate the environment, and install some dependencies. Once that is complete, we are going to run a command that will help Claude get a better understanding of our project. We're going to do so by running the init command. This is a command that we're going to execute inside

**VI [00:58]:** Trong suốt quá trình thực hiện dự án này, chúng ta sẽ tận dụng Claude rất nhiều để hỗ trợ qua từng bước. Chúng ta sẽ dùng Claude để thiết lập dự án, lập kế hoạch cho một tính năng mới, viết test và viết code; sau đó, trên một dự án hơi khác một chút, tôi sẽ chỉ cho bạn cách dùng Claude Code để tự động phát hiện và sửa lỗi trong môi trường production. Vậy hãy bắt đầu thôi. Quay lại trình soạn thảo code, tôi sẽ mở terminal và khởi chạy Claude Code ngay trong đó bằng lệnh Claude. Khi giao diện đã mở, tôi sẽ đưa ra chỉ thị đầu tiên cho Claude. Tôi sẽ yêu cầu nó đọc nội dung của tệp ReadMe và làm theo các hướng dẫn thiết lập được liệt kê bên trong đó — tức là đọc tệp ReadMe và thực thi các bước cài đặt có trong tệp. Sau đó, Claude sẽ sử dụng nhiều công cụ khác nhau để đọc tệp và chạy một loạt các lệnh. Nó sẽ tạo một môi trường ảo (virtual environment) mới, kích hoạt môi trường đó và cài đặt một số gói phụ thuộc. Khi hoàn tất, chúng ta sẽ chạy một lệnh giúp Claude hiểu rõ hơn về dự án của mình. Chúng ta sẽ làm điều đó bằng cách chạy lệnh init. Đây là một lệnh mà chúng ta sẽ thực thi ngay bên trong

> **EN [02:02]:** of Claude Code itself. When you execute this command, Claude will automatically scan your code base to understand your project's general architecture, coding style, and so on. Once complete, Claude will write all of its findings into a special file named Claude.MD. Whenever we run Claude again in the future, this file will be automatically included as context. And just so you know, there are three different Claude files, Project Local and User. We're going to see some references to these in a minute. So we'll discuss what they're all about then. Whenever you run this init command, you can also actually add in some special directions for some areas for Claude to focus on. So let's try this out right now and see what is generated for our project. I'm going to run the init command, and when I do, I'm going to pass in some special instructions. I'm going to ask Claude to include some detailed notes on defining MCP tools. Once it is all done, I'm going to take a look at the newly generated Claude.MD file. So this is a summary of what Claude thinks of our codebase. At the top, it will list out some important commands that it might need to run in the future. We'll get some listing around our coding style that we've used inside this

**VI [02:02]:** chính Claude Code. Khi bạn chạy lệnh này, Claude sẽ tự động quét codebase để nắm được kiến trúc tổng thể của dự án, phong cách viết code, v.v. Sau khi hoàn tất, Claude sẽ ghi toàn bộ những gì nó tìm hiểu được vào một tệp đặc biệt tên là Claude.MD. Bất cứ khi nào chúng ta chạy lại Claude trong tương lai, tệp này sẽ tự động được đưa vào làm ngữ cảnh. Và để bạn nắm thêm, có ba loại tệp Claude khác nhau: Project, Local và User. Chúng ta sẽ thấy nhắc đến các loại này trong ít phút nữa, và khi đó ta sẽ bàn kỹ hơn về vai trò của từng loại. Bất cứ khi nào bạn chạy lệnh init này, bạn cũng có thể truyền thêm các chỉ dẫn riêng về những phần bạn muốn Claude tập trung vào. Hãy thử ngay bây giờ xem nó tạo ra gì cho dự án của chúng ta nhé. Tôi sẽ chạy lệnh init, và đồng thời truyền vào một số hướng dẫn cụ thể. Tôi sẽ yêu cầu Claude bổ sung các ghi chú chi tiết về việc định nghĩa các MCP tool. Khi mọi thứ xong xuôi, tôi sẽ xem qua tệp Claude.MD vừa được tạo. Đây chính là bản tóm tắt những gì Claude hiểu về codebase của chúng ta. Ở phần đầu, nó sẽ liệt kê một số lệnh quan trọng mà nó có thể cần chạy sau này. Chúng ta cũng sẽ thấy danh sách tổng hợp về phong cách viết code đã dùng bên trong

> **EN [03:07]:** project. And then as I specially requested, it also included some information around defining MCP tools. As I mentioned a moment ago, this file is going to be included as context for Claude in any follow-up request we make in the future. Now, projects change over time. We might change our coding style or add in some additional commands. So if that ever happens, we can very easily manually edit this file, or we can choose to rerun the init command. If you rerun this command, Claude will update the contents of the Claude MD file. Finally, as a very small shortcut, we can put in a Pound and then type in some specific note that we want to be appended into the contents of that file. So we can use this as a tool to give very specific small directions to Claude that will be included in all follow-up requests. So for me, I might add in a direction here that says something like always apply appropriate types to function args.

**VI [03:07]:** dự án. Và đúng như tôi đã yêu cầu riêng, nó cũng bao gồm một số thông tin về việc định nghĩa các MCP tool. Như tôi đã đề cập cách đây ít phút, file này sẽ được đưa vào làm ngữ cảnh cho Claude trong mọi yêu cầu tiếp theo mà chúng ta thực hiện sau này. Tất nhiên, dự án sẽ thay đổi theo thời gian. Chúng ta có thể thay đổi coding style hoặc bổ sung thêm một số câu lệnh mới. Nếu điều đó xảy ra, bạn có thể chỉnh sửa file này thủ công một cách rất dễ dàng, hoặc chọn chạy lại lệnh init. Khi chạy lại lệnh này, Claude sẽ cập nhật nội dung của file Claude MD. Cuối cùng, như một lối tắt nhỏ rất tiện lợi, bạn có thể gõ dấu thăng (`#`) rồi nhập một ghi chú cụ thể nào đó mà bạn muốn nối thêm vào nội dung của file này. Nhờ vậy, bạn có thể dùng cách này để đưa ra những chỉ dẫn nhỏ rất cụ thể cho Claude, và chúng sẽ được đính kèm trong mọi yêu cầu về sau. Chẳng hạn với tôi, tôi có thể thêm một chỉ dẫn đại loại như: luôn áp dụng đúng kiểu dữ liệu (type) cho các tham số hàm.

> **EN [04:01]:** And if I run that, I'll then be asked where I want to add this little note. This is where we see that Project Local and User memory appear. In my case, this is a note that I want to be shared with everyone who is working on this project, so I will add it to Project memory. Once I add that in, I can then check the contents of my Claude.md file, and either somewhere under Code Style or perhaps at the very bottom, I'll probably see whatever note I just added in. At this point, we have added a new file to our project, and this project is being managed by Git. So normally, we would open up our terminal, stage this new file that we just created into Git, and then commit those changes. We could do all that manually, but it'd be a lot faster if we just asked Claude to do it for us. So I'll ask Claude to stage and commit all changes.

**VI [04:01]:** Và khi chạy lệnh đó, hệ thống sẽ hỏi tôi muốn thêm ghi chú nhỏ này vào đâu. Đây là lúc bạn thấy các tùy chọn Project Local và User memory xuất hiện. Trong trường hợp của tôi, đây là ghi chú mà tôi muốn chia sẻ với tất cả mọi người cùng làm việc trên dự án này, nên tôi sẽ thêm nó vào Project memory. Sau khi thêm xong, tôi có thể kiểm tra lại nội dung file Claude.md của mình; ở đâu đó trong mục Code Style hoặc có lẽ ở ngay cuối file, tôi sẽ thấy ghi chú mình vừa thêm. Đến lúc này, chúng ta đã thêm một file mới vào dự án, và dự án này đang được quản lý bằng Git. Thông thường, bạn sẽ mở terminal, stage file mới vừa tạo vào Git rồi commit các thay đổi đó. Chúng ta hoàn toàn có thể tự làm thủ công, nhưng sẽ nhanh hơn nhiều nếu nhờ Claude làm giúp. Vì vậy, tôi sẽ yêu cầu Claude stage và commit toàn bộ các thay đổi.

> **EN [04:46]:** Claude will then take a look at all the different changes we have made to the codebase, write a descriptive commit message, and commit those files. Next up, I would like to show you some techniques for increasing Claude's effectiveness when writing code. We are going to add a new feature into this project. As a reminder, this project is a very small, very simple MCP server. We are going to ask Claude to add in a new tool to the server that will read a Word document or a PDF file and convert the contents to Markdown. Now, we absolutely could just type in directions for that to Claude, something like make a Word doc plus PDF file to markdown conversion tool. But before doing that, I want you to know that we can dramatically increase the effectiveness of Claude by putting in a little bit more effort. So let me show you how.

**VI [04:46]:** Claude sau đó sẽ xem xét toàn bộ các thay đổi chúng ta đã thực hiện trên codebase, viết một commit message mô tả rõ ràng rồi commit các file đó. Tiếp theo, tôi muốn giới thiệu cho bạn một số kỹ thuật giúp tăng hiệu quả của Claude khi viết code. Chúng ta sẽ thêm một tính năng mới vào dự án này. Nhắc lại một chút, đây là một MCP server rất nhỏ và rất đơn giản. Chúng ta sẽ yêu cầu Claude bổ sung một tool mới vào server để đọc tài liệu Word hoặc file PDF rồi chuyển đổi nội dung sang Markdown. Tất nhiên, bạn hoàn toàn có thể chỉ cần gõ thẳng yêu cầu cho Claude, đại loại như: tạo một tool chuyển đổi tài liệu Word và file PDF sang Markdown. Nhưng trước khi làm vậy, tôi muốn bạn biết rằng chúng ta có thể nâng cao hiệu quả của Claude lên đáng kể chỉ bằng cách đầu tư thêm một chút công sức. Hãy để tôi chỉ cho bạn cách làm.

> **EN [05:31]:** Think of Claude Code as being an effort multiplier. If you put a little effort into how you direct Claude, you will get back significantly better results. I'm going to show you two different workflows, two different ways of instructing Claude on how to approach a task. Both of these workflows require a little bit of effort on your side, but they allow Claude to tackle much more complex problems. In this first workflow, we're going to go through three distinct steps. First, we're going to identify some areas of our code base that we know are relevant to a feature that we are trying to work on. We're then going to ask Claude to specifically read and analyze those files. Second, we're going to tell Claude about the feature we want to build and ask it to plan out a solution. So the steps will actually go through to implement whatever feature or problem you're trying to solve. And then finally, after Claude has gone through that planning step, we will ask Claude to actually implement these solutions. Let me show you how we would do this for our particular feature of adding in some new document conversion tool. So first, I'm going to go through my codebase and identify some different relevant files. You'll notice there is a Tools directory,

**VI [05:31]:** Hãy xem Claude Code như một công cụ khuếch đại nỗ lực (effort multiplier). Nếu bạn đầu tư thêm một chút công sức vào cách điều hướng Claude, kết quả nhận lại sẽ tốt hơn rõ rệt. Tôi sẽ giới thiệu cho bạn hai quy trình làm việc (workflow) khác nhau — tức hai cách khác nhau để hướng dẫn Claude tiếp cận một tác vụ. Cả hai quy trình này đều đòi hỏi bạn bỏ ra một chút công sức ban đầu, nhưng đổi lại chúng giúp Claude xử lý được những bài toán phức tạp hơn rất nhiều. Trong quy trình đầu tiên, chúng ta sẽ đi qua ba bước tách biệt. Đầu tiên, bạn xác định một số phần trong codebase mà bạn biết là có liên quan đến tính năng mình đang muốn xây dựng, sau đó yêu cầu Claude đọc và phân tích cụ thể các file đó. Thứ hai, bạn mô tả cho Claude về tính năng muốn xây dựng và yêu cầu Claude lên kế hoạch giải pháp — tức các bước cụ thể để triển khai tính năng hoặc giải quyết vấn đề bạn đặt ra. Và cuối cùng, sau khi Claude đã hoàn tất bước lập kế hoạch, bạn mới yêu cầu Claude thực sự triển khai các giải pháp đó. Hãy để tôi minh họa cách làm này cho đúng tính năng thêm mới tool chuyển đổi tài liệu của chúng ta. Trước tiên, tôi sẽ rà soát codebase của mình để xác định các file liên quan. Bạn sẽ thấy có một thư mục Tools,

> **EN [06:35]:** and inside there is a Math.py file. This is an example of a tool that has already been put together. So this might be some file that is relevant for the feature that we are trying to build, just because it gives Claude a better idea of how to author a tool. Second, we might ask Claude to take a look at the document.py file, which includes a very helpful function, binary document to markdown. So this will take in some amount of binary data and convert it to markdown. So we can tell Claude to take a look at these files, and Claude will get a better idea of how to write a tool in the first place, and then how to actually do the conversion. So I'm going to add in some instructions to Claude and ask it to just read the contents of those files.

**VI [06:35]:** và bên trong đó có file Math.py. Đây là một ví dụ về một tool đã được xây dựng hoàn chỉnh. Vì vậy, file này rất hữu ích cho tính năng chúng ta đang muốn làm, đơn giản vì nó giúp Claude hình dung rõ hơn cách viết một tool chuẩn. Thứ hai, chúng ta có thể yêu cầu Claude xem qua file document.py, nơi có sẵn một hàm rất hữu ích là binary document to markdown. Hàm này nhận vào dữ liệu nhị phân (binary data) và chuyển đổi nó sang Markdown. Như vậy, khi bảo Claude đọc các file này, Claude sẽ nắm được trước hết là cách tạo một tool, và sau đó là cách thực hiện việc chuyển đổi. Vậy nên tôi sẽ nhập chỉ dẫn cho Claude và yêu cầu nó chỉ đọc nội dung của những file đó.

> **EN [07:16]:** Next, I'm going to ask Claude to plan out the implementation of a new tool called Document Path to Markdown, which will take in a path to a PDF or Word document, read the file, convert the contents to Markdown, and return the results. I'm also going to tell Claude specifically to just plan the feature out and not to write any code just yet. In response, Claude is going to give us a pretty well detailed plan that's going to go through a couple of different steps that will be required to implement this entire thing. Finally, I will ask Claude to implement this plan. It's first going to update the document.py file, which is definitely correct. It's then going to update the main.py file, which is also good. And then finally, it will author a test around this new tool.

**VI [07:16]:** Tiếp theo, tôi sẽ yêu cầu Claude lập kế hoạch triển khai một tool mới tên là Document Path to Markdown — tool này sẽ nhận vào đường dẫn tới một file PDF hoặc tài liệu Word, đọc file, chuyển đổi nội dung sang Markdown và trả về kết quả. Tôi cũng sẽ dặn rõ Claude rằng lúc này chỉ cần lên kế hoạch cho tính năng chứ chưa viết bất kỳ dòng code nào. Phản hồi lại, Claude sẽ đưa ra một bản kế hoạch khá chi tiết, đi qua từng bước cần thiết để triển khai toàn bộ tính năng này. Cuối cùng, tôi sẽ yêu cầu Claude thực thi kế hoạch đó. Trước tiên, Claude cập nhật file document.py — điều này hoàn toàn chính xác. Sau đó, nó cập nhật file main.py — cũng rất chuẩn. Và cuối cùng, nó sẽ viết một bài kiểm thử (test) cho tool mới này.

> **EN [07:55]:** It's then going to run the test suite and make sure that the test actually passes. You'll notice that in the summary message, Claude also tells me that added in some error handling for non-existent or unsupported file types, which was definitely appropriate, even though it wasn't something that I actually asked for explicitly inside of my description of this feature. I'd like to show you another way that we could have asked Claude to implement this feature. Before I show you this alternative, I'm going to get Claude to remove all the code that it just wrote by stashing these changes. Now I am back to a clean slate where I don't have anything related to that new feature that was just implemented. The second technique that we are going to explore is a test-driven development workflow.

**VI [07:55]:** Tiếp theo, Claude sẽ chạy bộ kiểm thử (test suite) để đảm bảo bài test thực sự pass. Bạn sẽ nhận thấy trong thông báo tóm tắt, Claude cũng cho tôi biết rằng nó đã bổ sung thêm phần xử lý lỗi cho các trường hợp file không tồn tại hoặc định dạng file không được hỗ trợ — một bổ sung rất hợp lý, dù tôi không hề yêu cầu rõ điều đó trong phần mô tả tính năng. Bây giờ, tôi muốn giới thiệu cho bạn một cách khác để yêu cầu Claude triển khai tính năng này. Trước khi trình bày phương án thay thế đó, tôi sẽ bảo Claude loại bỏ toàn bộ đoạn code vừa viết bằng cách stash các thay đổi này lại. Giờ thì tôi đã quay về trạng thái sạch ban đầu, không còn bất cứ thứ gì liên quan đến tính năng mới vừa triển khai. Kỹ thuật thứ hai mà chúng ta sẽ khám phá là quy trình phát triển hướng kiểm thử (test-driven development workflow).

> **EN [08:35]:** Again, this requires some more effort from you up front, but it dramatically increases Claude's effectiveness. With this workflow, we will again ask Claude to take a look at some relevant context. Then, before writing any code, we're going to ask Claude to think of some different tests it could write related to our feature. Next, we will select the most relevant tests and ask Claude to implement them. Finally, after we have got some working tests put together, we will ask Claude to write out a solution and write code until the tests actually pass. So let me show you how this approach would actually look for the same exact feature, one where we are building a tool that's going to read a document off of our hard drive and convert its contents into Markdown. First, I'm going to run the slash clear command. This is going to clear up my conversation history with Claude, essentially resetting its context. In this case, I'm doing this just so it doesn't cheat off its previous solution. Then I will ask Claude to read those two relevant files once again.

**VI [08:35]:** Một lần nữa, cách này đòi hỏi bạn bỏ thêm chút công sức ngay từ đầu, nhưng nó làm tăng hiệu quả của Claude lên vượt bậc. Với quy trình này, trước hết chúng ta vẫn yêu cầu Claude xem qua các ngữ cảnh liên quan. Sau đó, trước khi viết bất kỳ đoạn code nào, chúng ta yêu cầu Claude nghĩ ra một số kịch bản test khác nhau có thể viết cho tính năng của mình. Kế tiếp, bạn chọn ra những bài test sát sườn nhất và yêu cầu Claude triển khai chúng. Cuối cùng, khi đã có sẵn các bài test hoàn chỉnh, chúng ta mới yêu cầu Claude viết giải pháp và chỉnh sửa code cho đến khi toàn bộ test đều pass. Hãy để tôi cho bạn thấy cách tiếp cận này diễn ra thế nào trên chính tính năng đó — xây dựng một tool đọc tài liệu từ ổ cứng và chuyển đổi nội dung sang Markdown. Đầu tiên, tôi sẽ chạy lệnh `/clear`. Lệnh này sẽ xóa lịch sử hội thoại của tôi với Claude, về cơ bản là đặt lại (reset) ngữ cảnh của nó. Trong trường hợp này, tôi làm vậy chỉ để Claude không "nhìn bài" từ giải pháp trước đó. Sau đó, tôi sẽ yêu cầu Claude đọc lại hai file liên quan kia một lần nữa.

> **EN [09:32]:** Then I'm going to add in some very clear instructions to think of some tests that it might write to evaluate this new feature that we want to build. Again, I'm going to ask it specifically to not write any code just yet. The suggestions I get back are really solid. Now, I don't really want to have to worry about tests 6, 7, and 8 because those are a little bit more specialized beyond what we're doing right now. So I'm going to ask Claude to just implement tests one through five. Now we will move on to the last step, where we will ask Claude to write out some code to make these tests pass. Very good, all the tests pass. Now, before we move on, I just want to remind you one more time that Claude Code really is an effort multiplier. You can put in very simple directions, and Claude will do its best. But you can dramatically increase Claude's effectiveness by putting in a little bit of effort on your side as well.

**VI [09:32]:** Tiếp theo, tôi sẽ đưa ra các chỉ dẫn thật rõ ràng để Claude nghĩ ra những bài test giúp đánh giá tính năng mới mà chúng ta muốn xây dựng. Một lần nữa, tôi dặn cụ thể là chưa viết bất kỳ dòng code nào vội. Những gợi ý nhận lại thực sự rất chất lượng. Lúc này, tôi chưa muốn bận tâm đến các bài test 6, 7 và 8 vì chúng hơi chuyên sâu quá mức so với những gì chúng ta đang làm hiện tại. Vì vậy, tôi sẽ yêu cầu Claude chỉ triển khai các bài test từ một đến năm. Bây giờ, chúng ta chuyển sang bước cuối cùng: yêu cầu Claude viết code sao cho các bài test này pass. Tuyệt vời, tất cả các bài test đều đã pass. Trước khi chuyển sang phần tiếp theo, tôi chỉ muốn nhắc lại với bạn một lần nữa rằng Claude Code thực sự là một công cụ khuếch đại nỗ lực. Bạn có thể đưa ra những chỉ dẫn rất đơn giản và Claude vẫn sẽ làm hết sức mình; nhưng bạn có thể nâng cao hiệu quả của Claude lên đáng kể nếu chủ động đầu tư thêm một chút công sức từ phía mình.
