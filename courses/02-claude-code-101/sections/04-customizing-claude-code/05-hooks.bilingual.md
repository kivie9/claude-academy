# 4.5 — Hooks
**Tiêu đề (VI):** Hooks
- **Khóa học:** Claude Code 101 · **Chương 4:** Customizing Claude Code
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/hooks
- **Bản tiếng Anh nguyên gốc:** [`05-hooks.en.md`](./05-hooks.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Hooks
### Hooks

> **EN:**
> Hooks let you run commands at specific points in Claude Code's lifecycle.
> The key difference between hooks and everything else covered in this course
> is that hooks are **deterministic** — they always run.

**VI:** Hooks cho phép bạn chạy các câu lệnh tại những thời điểm cụ thể trong vòng đời của Claude Code.
Điểm khác biệt cốt lõi giữa hooks và mọi thứ khác được đề cập trong khóa học này
là hooks mang tính **deterministic** (tất định) — chúng luôn chạy.

## Why Use Hooks
## Tại sao nên dùng Hooks

> **EN:**
> You can tell Claude in your CLAUDE.md to run Prettier after every file edit. Most of the time it will. But sometimes it won't. A hook makes it happen every single time, no exceptions.

**VI:** Bạn có thể dặn Claude trong file CLAUDE.md rằng hãy chạy Prettier sau mỗi lần chỉnh sửa file. Phần lớn thời gian nó sẽ làm vậy, nhưng đôi khi thì không. Một hook sẽ đảm bảo việc đó diễn ra mọi lúc, không có ngoại lệ.

> **EN:**
> Common use cases include:

**VI:** Các trường hợp sử dụng phổ biến bao gồm:

> **EN:**
> - Auto-formatting after file edits

**VI:** - Tự động format sau khi chỉnh sửa file

> **EN:**
> - Logging all executed commands for compliance

**VI:** - Ghi log mọi câu lệnh đã thực thi để đáp ứng yêu cầu tuân thủ

> **EN:**
> - Blocking dangerous operations like modifying production files

**VI:** - Chặn các thao tác nguy hiểm như chỉnh sửa file trên môi trường production

> **EN:**
> - Sending yourself notifications when Claude finishes a task

**VI:** - Tự gửi thông báo cho bạn khi Claude hoàn thành một tác vụ

## How They Work
## Cách hoạt động

> **EN:**
> Hooks are configured in your `settings.json`. You pick an event, optionally set a matcher for which tools it applies to, and provide a command to run. Some of the most common events are:

**VI:** Hooks được cấu hình trong file `settings.json` của bạn. Bạn chọn một sự kiện (event), tùy chọn thiết lập matcher để xác định công cụ nào được áp dụng, và cung cấp câu lệnh cần chạy. Một số sự kiện phổ biến nhất gồm:

> **EN:**
> - **PreToolUse** — runs before a tool call

**VI:** - **PreToolUse** — chạy trước một tool call

> **EN:**
> - **PostToolUse** — runs after a tool call completes

**VI:** - **PostToolUse** — chạy sau khi một tool call hoàn tất

> **EN:**
> - **UserPromptSubmit** — runs when you submit a prompt, before Claude processes it

**VI:** - **UserPromptSubmit** — chạy khi bạn gửi một prompt, trước khi Claude xử lý nó

> **EN:**
> - **Stop** — runs when Claude finishes responding

**VI:** - **Stop** — chạy khi Claude trả lời xong

> **EN:**
> - **Notification** — runs when Claude sends a notification

**VI:** - **Notification** — chạy khi Claude gửi một thông báo

> **EN:**
> These are just a few of the events you can hook into — Claude Code supports many more. See the [hooks reference](https://code.claude.com/docs/en/hooks) for the full list.

**VI:** Đây chỉ là một vài sự kiện mà bạn có thể gắn hook vào — Claude Code còn hỗ trợ nhiều sự kiện khác nữa. Xem [tài liệu tham khảo về hooks](https://code.claude.com/docs/en/hooks) để biết danh sách đầy đủ.

> **EN:**
> You configure them by editing `settings.json` directly. The `/hooks` command inside Claude Code opens a read-only list of your configured hooks, so you can check that a new one shows up.

**VI:** Bạn cấu hình chúng bằng cách chỉnh sửa trực tiếp `settings.json`. Câu lệnh `/hooks` bên trong Claude Code sẽ mở ra danh sách chỉ đọc (read-only) gồm các hooks bạn đã cấu hình, giúp bạn kiểm tra xem hook mới đã xuất hiện hay chưa.

![The settings.json file inside the .claude directory with hooks configuration](https://academy.claude.com/assets/media/de2ac2dab9f24bb445af53ec3f2dbb17f4399fb472247165532f814f350126d5.jpg)

## A Practical Example
## Một ví dụ thực tế

> **EN:**
> The most common hook: auto-formatting after edits. Set a **PostToolUse** hook with a matcher of `"Edit|Write"` so it fires after Claude uses the Edit or Write tool. The command checks the file extension and runs the appropriate formatter: Prettier for TypeScript, gofmt for Go, whatever your project uses.

**VI:** Hook phổ biến nhất: tự động format sau khi chỉnh sửa. Thiết lập một **PostToolUse** hook với matcher là `"Edit|Write"` để nó kích hoạt sau khi Claude dùng công cụ Edit hoặc Write. Câu lệnh sẽ kiểm tra phần mở rộng của file và chạy trình format phù hợp: Prettier cho TypeScript, gofmt cho Go, hay bất kỳ công cụ nào dự án của bạn sử dụng.

## Blocking with PreToolUse
## Chặn thao tác với PreToolUse

> **EN:**
> PreToolUse hooks can **block tool calls** before they execute. Your hook receives the tool name and input as JSON on stdin. The exit code determines the behavior:

**VI:** PreToolUse hooks có thể **chặn các tool call** trước khi chúng thực thi. Hook của bạn nhận tên công cụ và dữ liệu đầu vào dưới dạng JSON qua stdin. Mã thoát (exit code) sẽ quyết định hành vi tiếp theo:

> **EN:**
> - **Exit code 0** — proceed normally.

**VI:** - **Exit code 0** — tiếp tục bình thường.

> **EN:**
> - **Exit code 2** — block the action. The stderr message gets fed back to Claude as feedback so it knows why it was blocked and can adjust.

**VI:** - **Exit code 2** — chặn hành động. Thông báo stderr sẽ được gửi ngược lại cho Claude làm phản hồi để nó biết lý do bị chặn và có thể điều chỉnh.

> **EN:**
> - **Any other exit code** — a non-blocking error that gets shown to you but doesn't stop anything.

**VI:** - **Bất kỳ exit code nào khác** — lỗi không gây chặn (non-blocking), được hiển thị cho bạn xem nhưng không dừng thao tác nào cả.

> **EN:**
> This is how you enforce hard rules. Block writes to a production config directory. Block bash commands that contain `rm -rf`. Block commits to main. Whatever your team needs to be *guaranteed*, not suggested.

**VI:** Đây là cách bạn áp đặt các quy tắc cứng. Chặn ghi vào thư mục cấu hình production. Chặn các lệnh bash có chứa `rm -rf`. Chặn commit trực tiếp lên nhánh main. Bất cứ điều gì đội ngũ của bạn cần phải được *đảm bảo chắc chắn*, chứ không chỉ là gợi ý.

![A settings.json file showing PreToolUse and PostToolUse hooks with matchers and commands](https://academy.claude.com/assets/media/6749d1e1eb639dbc9d9532162c45f182aa63b60e4c6fc633e1d32f7780324234.jpg)

## Sharing Hooks with Your Team
## Chia sẻ Hooks với đội ngũ của bạn

> **EN:**
> Hooks configured in `.claude/settings.json` are project-level and can be checked into your repo. This means your entire team gets the same hooks automatically. Use the `CLAUDE_PROJECT_DIR` environment variable in your commands to reference scripts stored in your project, so they work regardless of Claude's current working directory.

**VI:** Các hooks được cấu hình trong `.claude/settings.json` nằm ở cấp độ dự án và có thể được đưa vào repo của bạn. Điều này đồng nghĩa cả đội ngũ của bạn sẽ tự động nhận được cùng một bộ hooks. Hãy dùng biến môi trường `CLAUDE_PROJECT_DIR` trong câu lệnh để tham chiếu đến các script lưu trong dự án, giúp chúng hoạt động bất kể thư mục làm việc hiện tại của Claude là gì.

## Recap
## Tóm tắt

> **EN:**
> Hooks give you deterministic control over Claude Code's behavior. Use PostToolUse for auto-formatting and logging. Use PreToolUse to block dangerous operations. Configure them in `settings.json` and view them with `/hooks`. And check them into your repo so your team gets them too.

**VI:** Hooks mang lại cho bạn khả năng kiểm soát mang tính tất định đối với hành vi của Claude Code. Dùng PostToolUse để tự động format và ghi log. Dùng PreToolUse để chặn các thao tác nguy hiểm. Cấu hình chúng trong `settings.json`, xem lại bằng `/hooks`, và đưa chúng vào repo để cả đội ngũ của bạn cùng sử dụng.

> **EN:**
> If something needs to happen every time without fail, don't put it in a prompt. Put it in a hook.

**VI:** Nếu một việc gì đó cần xảy ra mọi lúc không sai sót, đừng đưa nó vào prompt. Hãy đưa nó vào một hook.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: The video says a hook runs after every file edit with no exceptions. It runs whenever its event happens, and edits made with shell commands like sed don't trigger an edit hook. The words in brackets, at 0:30, correct what the video says.

**VI:** Đính chính: Trong video có nói rằng một hook sẽ chạy sau mỗi lần chỉnh sửa file mà không có ngoại lệ. Thực tế, hook chạy bất cứ khi nào sự kiện tương ứng xảy ra, và các chỉnh sửa thực hiện bằng lệnh shell như sed sẽ không kích hoạt edit hook. Phần chữ trong ngoặc vuông tại mốc 0:30 là để đính chính lại nội dung video.

> **EN:** Hooks let you run commands at different points in Claude Code's life cycle. The key difference between hooks and everything else we've covered is that hooks are deterministic. They always run. So put it this way: you can tell Claude in your CLAUDE.md file to run Prettier after every file edit, and most of the time it will do that, but sometimes it won't. It's not perfect. But a hook makes it happen [whenever the event it's set up for happens].

**VI:** Hooks cho phép bạn chạy các câu lệnh tại những thời điểm khác nhau trong vòng đời của Claude Code. Điểm khác biệt cốt lõi giữa hooks và mọi thứ khác chúng ta đã học là hooks mang tính tất định (deterministic). Chúng luôn chạy. Nói dễ hiểu thì thế này: bạn có thể dặn Claude trong file CLAUDE.md rằng hãy chạy Prettier sau mỗi lần chỉnh sửa file, và phần lớn thời gian nó sẽ làm vậy, nhưng đôi khi thì không. Cách đó không hoàn hảo. Nhưng một hook sẽ khiến việc đó diễn ra [bất cứ khi nào sự kiện mà nó được thiết lập xảy ra].

> **EN:** Use cases could include auto-formatting after file edits, logging all executed commands for compliance, blocking dangerous operations like modifying production files, and sending yourself notifications when Claude finishes a task.

**VI:** Các trường hợp sử dụng có thể bao gồm tự động format sau khi chỉnh sửa file, ghi log mọi câu lệnh đã thực thi để đáp ứng yêu cầu tuân thủ, chặn các thao tác nguy hiểm như chỉnh sửa file production, và tự gửi thông báo cho bạn khi Claude hoàn thành một tác vụ.

> **EN:** Hooks are configured in your settings.json file. You pick an event, optionally set a matcher for which tools it applies to, and provide a command to run. User prompt submit runs when you submit a prompt before Claude processes it. Pre-tool use runs before a tool call. Post-tool use runs after a tool call completes. Notification runs when Claude sends a notification. And stop runs when Claude finishes responding.

**VI:** Hooks được cấu hình trong file settings.json của bạn. Bạn chọn một sự kiện, tùy chọn thiết lập matcher để xác định công cụ nào được áp dụng, và cung cấp câu lệnh cần chạy. User prompt submit chạy khi bạn gửi một prompt trước khi Claude xử lý nó. Pre-tool use chạy trước một tool call. Post-tool use chạy sau khi một tool call hoàn tất. Notification chạy khi Claude gửi thông báo. Và stop chạy khi Claude trả lời xong.

> **EN:** The most common hook: auto-formatting after edits. You set a post-tool use hook with a matcher of edit or multi-edit, right? So it fires whenever Claude modifies a file. The command checks the file extension and runs the appropriate formatter. This could be Prettier for TypeScript, go format for Go, Ruff for Python, whatever your project uses.

**VI:** Hook phổ biến nhất: tự động format sau khi chỉnh sửa. Bạn thiết lập một post-tool use hook với matcher là edit hoặc multi-edit, đúng không? Nhờ vậy nó sẽ kích hoạt bất cứ khi nào Claude sửa đổi một file. Câu lệnh sẽ kiểm tra phần mở rộng của file và chạy trình format phù hợp. Đó có thể là Prettier cho TypeScript, go format cho Go, Ruff cho Python, hay bất kỳ công cụ nào dự án của bạn sử dụng.

> **EN:** Pre-tool use hooks can block tool calls before they execute. So your hook receives a tool name and input as JSON on STDIN. If it exits with code 2, the action is blocked, and the STDERR message gets fed back to Claude as feedback, so Claude knows why it was blocked and can adjust. Exit code 0 means proceed, exit code 2 means block. This is how you enforce hard rules. Block writes to a production config directory, block bash commands that contain rm -rf, block commits to main, whatever your team needs to be guaranteed, not suggested.

**VI:** Pre-tool use hooks có thể chặn các tool call trước khi chúng thực thi. Cụ thể, hook của bạn nhận tên công cụ và dữ liệu đầu vào dưới dạng JSON qua STDIN. Nếu nó thoát với mã 2, hành động sẽ bị chặn và thông báo STDERR sẽ được gửi ngược lại cho Claude làm phản hồi, giúp Claude biết lý do bị chặn và có thể điều chỉnh. Exit code 0 nghĩa là tiếp tục, exit code 2 nghĩa là chặn. Đây là cách bạn áp đặt các quy tắc cứng. Chặn ghi vào thư mục cấu hình production, chặn các lệnh bash chứa rm -rf, chặn commit lên main, bất cứ điều gì đội ngũ của bạn cần được đảm bảo chắc chắn chứ không chỉ là gợi ý.

> **EN:** Hooks configured in .claude/settings.json are project level and can be checked into your repo. This means that your entire team gets the same hooks automatically. Use the CLAUDE_PROJECT_DIR environment variable in your commands to reference scripts stored in your project so they work regardless of Claude's current working directory.

**VI:** Các hooks được cấu hình trong .claude/settings.json nằm ở cấp độ dự án và có thể được đưa vào repo của bạn. Điều này có nghĩa là cả đội ngũ của bạn sẽ tự động có được cùng một bộ hooks. Hãy sử dụng biến môi trường CLAUDE_PROJECT_DIR trong các câu lệnh để tham chiếu tới những script lưu trong dự án, giúp chúng hoạt động bất kể thư mục làm việc hiện tại của Claude là gì.

> **EN:** Hooks give you deterministic control over Claude Code behavior. Use post-tool use for auto-formatting and logging. Use pre-tool use to block dangerous operations. Configure them in /hooks or in settings.json and check them into your repository so your team gets them too. If something needs to happen every time without fail, don't put it in a prompt. Put it in a hook.

**VI:** Hooks mang lại cho bạn khả năng kiểm soát mang tính tất định đối với hành vi của Claude Code. Dùng post-tool use để tự động format và ghi log. Dùng pre-tool use để chặn các thao tác nguy hiểm. Cấu hình chúng trong /hooks hoặc trong settings.json rồi đưa vào repository để cả đội ngũ của bạn cùng sử dụng. Nếu một việc gì đó cần xảy ra mọi lúc không sai sót, đừng đưa nó vào prompt. Hãy đưa nó vào một hook.
