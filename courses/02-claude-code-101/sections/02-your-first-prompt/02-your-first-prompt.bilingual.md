# 2.2 — Your first prompt
**Tiêu đề (VI):** Prompt đầu tiên của bạn
- **Khóa học:** Claude Code 101 · **Chương 2:** Your first prompt
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/your-first-prompt
- **Bản tiếng Anh nguyên gốc:** [`02-your-first-prompt.en.md`](./02-your-first-prompt.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Your First Prompt
### Prompt đầu tiên của bạn

> **EN:**
> You talk to Claude Code like you would any AI assistant. When entering your
> prompt, here are some things to consider that can both protect you and make
> things easier.

**VI:** Bạn trò chuyện với Claude Code giống như với bất kỳ trợ lý AI nào khác. Khi nhập prompt, có một vài điều bạn nên cân nhắc để vừa bảo vệ chính mình vừa giúp mọi thứ diễn ra thuận lợi hơn.

## Choosing a Permission Mode
## Chọn chế độ cấp quyền

> **EN:**
> You can choose how much oversight to keep while Claude works. Press `Shift + Tab` to cycle between modes.

**VI:** Bạn có thể chọn mức độ giám sát khi Claude làm việc. Nhấn `Shift + Tab` để chuyển đổi lần lượt giữa các chế độ.

> **EN:**
> - **Manual mode:** Claude asks permission each time it wants to edit a file or run a command.

**VI:** - **Manual mode:** Claude sẽ xin phép bạn mỗi khi muốn chỉnh sửa file hoặc chạy lệnh.

> **EN:**
> - **Auto-accept mode:** File edits and common filesystem commands like `mkdir`, `mv`, and `rm` are automatically approved, but other commands still require your permission.

**VI:** - **Auto-accept mode:** Các thao tác chỉnh sửa file và những lệnh hệ thống tập tin phổ biến như `mkdir`, `mv` và `rm` được tự động phê duyệt, nhưng các lệnh khác vẫn cần bạn cấp quyền.

> **EN:**
> - **Auto mode:** Claude works without routine permission prompts while a background safety check screens most actions; when something is blocked, Claude usually finds a safer approach or asks you for the go-ahead.

**VI:** - **Auto mode:** Claude làm việc mà không hiển thị các thông báo xin phép thường lệ, trong khi một lớp kiểm tra an toàn chạy nền sẽ sàng lọc phần lớn hành động; khi có thao tác bị chặn, Claude thường tìm cách tiếp cận an toàn hơn hoặc hỏi bạn để được thông qua.

> **EN:**
> There's no right or wrong answer — it's whatever you're comfortable with.

**VI:** Không có lựa chọn nào là đúng hay sai — hãy chọn chế độ mà bạn cảm thấy thoải mái nhất.

![Claude Code in auto-accept mode, reading files and working through a task](https://academy.claude.com/assets/media/03c5a203be29e0bc03bd7b3fd14794232c15a9a6e1ecf583dcf6372ead0afab5.jpg)

## Plan Mode
## Plan Mode

> **EN:**
> Within the `Shift + Tab` menu is **Plan Mode**. Plan mode takes your prompt, then reads files and runs shell commands to analyze your codebase and research your suggested implementation, without editing your source files. It will ask clarifying questions along the way, then return a detailed plan it can execute.

**VI:** Trong menu `Shift + Tab` có **Plan Mode** (Chế độ lập kế hoạch). Plan mode tiếp nhận prompt của bạn, sau đó đọc các file và chạy lệnh shell để phân tích codebase cũng như nghiên cứu phương án triển khai bạn đề xuất mà không chỉnh sửa các file mã nguồn. Trong quá trình đó, Claude sẽ đặt câu hỏi để làm rõ những điểm cần thiết, rồi trả về một kế hoạch chi tiết sẵn sàng để thực thi.

> **EN:**
> Plan mode is great for planning complex changes or doing a safe code review. Many times you'll be asking Claude to handle multi-step implementations toward a feature, and this is exactly where Plan Mode excels.

**VI:** Plan mode rất phù hợp để lên kế hoạch cho những thay đổi phức tạp hoặc thực hiện review code an toàn. Nhiều lúc bạn sẽ yêu cầu Claude xử lý các bước triển khai nhiều giai đoạn để hoàn thiện một tính năng, và đây chính là thế mạnh nổi bật của Plan Mode.

![Claude Code with plan mode on, showing the status bar indicator](https://academy.claude.com/assets/media/35c731fbc7684c11b8586a029ca4424037845a4f9c37c5cbd5fdb23a088dd530.jpg)

## Example: Add a Dark Mode Toggle
## Ví dụ: Thêm nút chuyển đổi Dark Mode

> **EN:**
> Let's walk through an example. Say you have an application that needs a dark mode toggle. Open the root directory of your project and run `claude`. Press `Shift + Tab` until the status bar shows `plan mode on`, then write a prompt like:

**VI:** Hãy cùng xem qua một ví dụ. Giả sử bạn có một ứng dụng cần thêm nút bật/tắt dark mode. Hãy mở thư mục gốc của dự án và chạy `claude`. Nhấn `Shift + Tab` cho đến khi thanh trạng thái hiển thị `plan mode on`, rồi viết một prompt như sau:

> **EN:**
> My app needs a dark mode implemented across the entire app. Can you create a toggle switch on the header that allows a user to toggle between light mode and dark mode? I need you to find a good contrast color that works based on my existing light theme.

**VI:** Ứng dụng của tôi cần triển khai dark mode cho toàn bộ giao diện. Bạn có thể tạo một nút gạt chuyển đổi trên thanh header để người dùng chuyển qua lại giữa light mode và dark mode không? Tôi cần bạn chọn màu sắc có độ tương phản tốt, phù hợp với giao diện sáng (light theme) hiện có.

> **EN:**
> [Open in Claude Code](claude://code/new?q=My%20app%20needs%20a%20dark%20mode%20implemented%20across%20the%20entire%20app.%20Can%20you%20create%20a%20toggle%20switch%20on%20the%20header%20that%20allows%20a%20user%20to%20toggle%20between%20light%20mode%20and%20dark%20mode%3F%20I%20need%20you%20to%20find%20a%20good%20contrast%20color%20that%20works%20based%20on%20my%20existing%20light%20theme.)

**VI:** [Mở trong Claude Code](claude://code/new?q=My%20app%20needs%20a%20dark%20mode%20implemented%20across%20the%20entire%20app.%20Can%20you%20create%20a%20toggle%20switch%20on%20the%20header%20that%20allows%20a%20user%20to%20toggle%20between%20light%20mode%20and%20dark%20mode%3F%20I%20need%20you%20to%20find%20a%20good%20contrast%20color%20that%20works%20based%20on%20my%20existing%20light%20theme.)

![Entering the dark mode prompt in Claude Code with plan mode enabled](https://academy.claude.com/assets/media/1ce2a4dba2481bee8c10eab409ac797f7ac5df3a7a5fc75541fb25b564e18cb5.jpg)

> **EN:**
> Let Claude plan it out. After reviewing the plan, if it looks good, accept it and let Claude work through it — depending on your permission mode, it may check in with you along the way. At the end, you can see exactly what Claude did and how it reached its conclusions.

**VI:** Hãy để Claude lập kế hoạch. Sau khi xem xét, nếu thấy hợp lý, bạn hãy chấp nhận và để Claude bắt tay vào thực hiện — tùy thuộc vào chế độ cấp quyền đã chọn, Claude có thể hỏi ý kiến bạn trong quá trình làm. Cuối cùng, bạn sẽ thấy chính xác những gì Claude đã thực hiện và cách nó đi đến kết luận.

## Recap
## Tóm tắt

> **EN:**
> When using Claude Code, try to be as descriptive as possible with your prompt. If you want to stay in the loop at every step, you can. Use Plan Mode to let Claude dig into the details of what you want to achieve before executing on any code.

**VI:** Khi sử dụng Claude Code, hãy cố gắng mô tả thật chi tiết trong prompt của bạn. Nếu muốn theo sát và kiểm soát từng bước, bạn hoàn toàn có thể làm vậy. Hãy tận dụng Plan Mode để Claude đi sâu vào chi tiết mục tiêu bạn muốn đạt được trước khi thực thi bất kỳ dòng code nào.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: The video says Auto Accept mode asks before every command. It doesn't. The words in brackets, at 0:26, correct what the video says.

**VI:** Đính chính: Trong video có nói chế độ Auto Accept sẽ hỏi trước mọi lệnh, nhưng thực tế không phải vậy. Phần nội dung trong ngoặc vuông ở mốc 0:26 đã đính chính lại thông tin này.

> **EN:** You talk to Claude Code like you would talk to any AI assistant. When entering your prompt, here are some things that you can consider that can both protect and make things easier for you.

**VI:** Bạn trò chuyện với Claude Code giống như với bất kỳ trợ lý AI nào khác. Khi nhập prompt, có một vài điều bạn nên cân nhắc để vừa bảo vệ bản thân vừa giúp công việc thuận tiện hơn.

> **EN:** You can choose whether Claude auto accepts every file change it suggests or require it to ask you for explicit permission each time. With Shift plus Tab, you can cycle between both modes. In Auto Accept mode, it will automatically approve an edit or creation of a file, [and common filesystem commands like mkdir, mv, and rm. It still asks for other commands, apart from a built-in set of read-only ones like ls and git status]. There isn't a right or wrong way. It's just whatever you feel the most comfortable with.

**VI:** Bạn có thể chọn để Claude tự động chấp nhận mọi thay đổi file mà nó đề xuất, hoặc yêu cầu Claude phải xin phép bạn rõ ràng mỗi lần thực hiện. Với tổ hợp phím Shift + Tab, bạn có thể chuyển đổi qua lại giữa hai chế độ. Ở chế độ Auto Accept, Claude sẽ tự động phê duyệt việc chỉnh sửa hoặc tạo file, [cùng các lệnh hệ thống tập tin phổ biến như mkdir, mv và rm. Nó vẫn sẽ hỏi ý kiến với các lệnh khác, ngoại trừ một tập hợp các lệnh chỉ đọc tích hợp sẵn như ls và git status]. Không có cách nào đúng hay sai cả — quan trọng là bạn cảm thấy thoải mái nhất với lựa chọn nào.

> **EN:** Within this shift tab menu is the plan mode. Plan mode takes your prompt and uses read-only tools to analyze your code base and do research on your suggested implementation. It will also ask you questions on items that it wants clarification on. It then returns to you a long detailed plan that it can execute on in more detail. Plan mode works great for planning complex changes or doing a safe code review. A lot of the time, you're asking Claude to do multi-step implementations towards a feature, and this is exactly what plan mode excels at.

**VI:** Trong menu Shift + Tab này còn có Plan mode. Plan mode sẽ nhận prompt của bạn và sử dụng các công cụ chỉ đọc để phân tích codebase cũng như nghiên cứu phương án triển khai bạn đề xuất. Nó cũng sẽ đặt câu hỏi về những điểm cần làm rõ, sau đó trả về cho bạn một bản kế hoạch chi tiết để có thể thực thi cụ thể hơn. Plan mode rất hiệu quả cho việc lập kế hoạch những thay đổi phức tạp hoặc thực hiện review code an toàn. Rất nhiều lần bạn sẽ cần Claude triển khai một tính năng qua nhiều bước, và đó chính là lúc Plan mode phát huy thế mạnh.

> **EN:** So, why don't we give it a try? I have an application here that desperately needs a dark mode toggle. So I'm going to use Claude Code to implement this for me. So I'm in the root directory of my project. I'm going to hit the shift tab a couple times to go into plan mode. Then let's write out the prompt. My app needs a dark mode implemented across the entire app. Can you create a toggle switch on the header that allows user to toggle between light mode and dark mode? I need you to find a good contrast color that works based on my existing light theme.

**VI:** Vậy sao chúng ta không thử ngay nhỉ? Tôi đang có một ứng dụng rất cần nút chuyển đổi dark mode, nên tôi sẽ dùng Claude Code để triển khai giúp mình. Hiện tôi đang ở thư mục gốc của dự án. Tôi sẽ nhấn Shift + Tab vài lần để chuyển sang Plan mode, rồi viết prompt như sau: Ứng dụng của tôi cần triển khai dark mode cho toàn bộ giao diện. Bạn có thể tạo một nút gạt chuyển đổi trên thanh header để người dùng chuyển qua lại giữa light mode và dark mode không? Tôi cần bạn tìm một màu sắc có độ tương phản tốt, phù hợp với giao diện sáng (light theme) hiện tại của tôi.

> **EN:** And, let's let Claude plan this out. And after reviewing, I think it looks pretty good. At the end of all this, we can see explicitly what Claude did and how it came to its conclusion. And, the dark mode is looking pretty good. Awesome.

**VI:** Giờ hãy để Claude lập kế hoạch. Sau khi xem lại, tôi thấy kế hoạch này khá ổn. Cuối cùng, sau khi hoàn tất, chúng ta có thể thấy rõ ràng từng việc Claude đã làm và cách nó đi đến kết luận. Và giao diện dark mode trông rất đẹp. Tuyệt vời.

> **EN:** When using Claude Code, try to be as descriptive as possible with your prompt. If you want to stay in the loop at every step, you can do that. Use plan mode to let Claude get a little bit more in the nitty gritty with what you want to achieve before executing on that plan.

**VI:** Khi dùng Claude Code, hãy cố gắng mô tả thật chi tiết trong prompt của bạn. Nếu muốn tham gia theo sát ở từng bước, bạn hoàn toàn có thể làm điều đó. Hãy sử dụng Plan mode để Claude đi sâu hơn vào từng chi tiết về những gì bạn muốn đạt được trước khi bắt tay vào thực thi kế hoạch.
