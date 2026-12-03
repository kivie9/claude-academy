# 11.5 — Agents and tools
**Tiêu đề (VI):** Agent và công cụ
- **Khóa học:** Building with the Claude API · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287803
- **Bản tiếng Anh nguyên gốc:** [`05-agents-and-tools.en.md`](./05-agents-and-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Agents represent a shift from the structured workflows we've been working with. While workflows are perfect when you know the exact steps needed to complete a task, agents shine when you're not sure what those steps should be. Instead of defining a rigid sequence, you give Claude a goal and a set of tools, then let it figure out how to combine those tools to achieve the objective.

**VI:** Agent đánh dấu một bước chuyển dịch so với các workflow có cấu trúc mà chúng ta đã làm việc từ đầu đến giờ. Trong khi workflow rất lý tưởng khi bạn biết chính xác các bước cần thiết để hoàn thành một tác vụ, agent lại tỏa sáng khi bạn không chắc các bước đó nên là gì. Thay vì định nghĩa một trình tự cứng nhắc, bạn giao cho Claude một mục tiêu và một tập hợp các công cụ (tools), rồi để nó tự tìm cách kết hợp những công cụ đó nhằm đạt được mục tiêu.

> **EN:**
> This flexibility makes agents attractive for building applications that need to handle varied, unpredictable tasks. You can create an agent once, ensure it works reasonably well, and then deploy it to solve a wide range of problems. However, this flexibility comes with trade-offs in reliability and cost that we'll explore later.

**VI:** Sự linh hoạt này khiến agent trở nên hấp dẫn để xây dựng các ứng dụng cần xử lý những tác vụ đa dạng, khó lường trước. Bạn có thể tạo một agent một lần, đảm bảo nó hoạt động đủ tốt, rồi triển khai để giải quyết hàng loạt vấn đề khác nhau. Tuy nhiên, sự linh hoạt này đi kèm với những đánh đổi về độ tin cậy và chi phí mà chúng ta sẽ tìm hiểu sau.

## How Tools Make the Agent
## Cách công cụ tạo nên Agent

> **EN:**
> The real power of agents lies in their ability to combine simple tools in unexpected ways. Consider a basic set of datetime tools:

**VI:** Sức mạnh thực sự của agent nằm ở khả năng kết hợp các công cụ đơn giản theo những cách không ngờ tới. Hãy xét một bộ công cụ ngày giờ cơ bản:

> **EN:**
> - `get_current_datetime` - Gets the current date and time

**VI:** - `get_current_datetime` - Lấy ngày và giờ hiện tại

> **EN:**
> - `add_duration_to_datetime` - Adds time to a given date

**VI:** - `add_duration_to_datetime` - Cộng thêm khoảng thời gian vào một ngày cho trước

> **EN:**
> - `set_reminder` - Creates a reminder for a specific time

**VI:** - `set_reminder` - Tạo lời nhắc cho một thời điểm cụ thể

> **EN:**
> These tools seem simple individually, but Claude can chain them together to handle surprisingly complex requests:

**VI:** Khi đứng riêng lẻ, các công cụ này có vẻ đơn giản, nhưng Claude có thể nối tiếp chúng lại để xử lý những yêu cầu phức tạp đến bất ngờ:

> **EN:**
> For "What's the time?", Claude simply calls `get_current_datetime`. But for "What day of the week is it in 11 days?", it chains `get_current_datetime` followed by `add_duration_to_datetime`. For setting a gym reminder next Wednesday, it might use all three tools in sequence.

**VI:** Với câu hỏi "Bây giờ là mấy giờ?", Claude chỉ cần gọi `get_current_datetime`. Nhưng với câu hỏi "11 ngày nữa là thứ mấy trong tuần?", nó sẽ gọi nối tiếp `get_current_datetime` rồi đến `add_duration_to_datetime`. Còn để đặt lời nhắc đi tập gym vào thứ Tư tuần tới, nó có thể dùng tuần tự cả ba công cụ.

> **EN:**
> Claude can even recognize when it needs more information. If you ask "When does my 90-day warranty expire?", it knows to ask when you purchased the item before calculating the expiration date.

**VI:** Claude thậm chí có thể nhận biết khi nào mình cần thêm thông tin. Nếu bạn hỏi "Bảo hành 90 ngày của tôi khi nào hết hạn?", nó biết cần hỏi bạn đã mua món đồ đó vào lúc nào trước khi tính toán ngày hết hạn.

## Tools Should Be Abstract
## Công cụ nên có tính trừu tượng

> **EN:**
> The key insight for building effective agents is providing reasonably abstract tools rather than hyper-specialized ones. Claude Code demonstrates this principle perfectly.

**VI:** Điểm mấu chốt để xây dựng agent hiệu quả là cung cấp các công cụ có mức độ trừu tượng hợp lý thay vì các công cụ quá chuyên biệt. Claude Code minh họa hoàn hảo cho nguyên tắc này.

> **EN:**
> Claude Code has access to generic, flexible tools like:

**VI:** Claude Code được cấp quyền truy cập vào các công cụ tổng quát, linh hoạt như:

> **EN:**
> - `bash` - Run any command

**VI:** - `bash` - Chạy bất kỳ câu lệnh nào

> **EN:**
> - `read` - Read any file

**VI:** - `read` - Đọc bất kỳ file nào

> **EN:**
> - `write` - Create any file

**VI:** - `write` - Tạo bất kỳ file nào

> **EN:**
> - `edit` - Modify files

**VI:** - `edit` - Chỉnh sửa file

> **EN:**
> - `glob` - Find files

**VI:** - `glob` - Tìm kiếm file

> **EN:**
> - `grep` - Search file contents

**VI:** - `grep` - Tìm kiếm nội dung trong file

> **EN:**
> It notably doesn't have specialized tools like "refactor code" or "install dependencies." Instead, Claude figures out how to use the basic tools to accomplish these complex tasks. This abstraction allows it to handle countless programming scenarios that the developers never explicitly planned for.

**VI:** Đáng chú ý là nó không có những công cụ chuyên biệt kiểu như "refactor code" hay "cài đặt dependencies". Thay vào đó, Claude tự tìm cách sử dụng các công cụ cơ bản để hoàn thành những tác vụ phức tạp này. Tính trừu tượng đó cho phép nó xử lý vô số tình huống lập trình mà các nhà phát triển chưa từng lường trước một cách tường minh.

## Best Practice: Combinable Tools
## Thực hành tốt nhất: Công cụ có thể kết hợp

> **EN:**
> When designing agents, provide tools that Claude can combine in creative ways. For example, a social media video agent might include:

**VI:** Khi thiết kế agent, hãy cung cấp những công cụ mà Claude có thể kết hợp theo nhiều cách sáng tạo. Ví dụ, một agent làm video mạng xã hội có thể bao gồm:

> **EN:**
> - `bash` - Access to FFMPEG for video processing

**VI:** - `bash` - Truy cập FFMPEG để xử lý video

> **EN:**
> - `generate_image` - Create images from prompts

**VI:** - `generate_image` - Tạo hình ảnh từ prompt

> **EN:**
> - `text_to_speech` - Convert text to audio

**VI:** - `text_to_speech` - Chuyển văn bản thành âm thanh

> **EN:**
> - `post_media` - Upload content to social platforms

**VI:** - `post_media` - Đăng tải nội dung lên các nền tảng mạng xã hội

> **EN:**
> This tool set enables both simple workflows (create and post a video) and more interactive experiences where the agent might generate a sample image first, get user approval, then proceed with video creation.

**VI:** Bộ công cụ này cho phép thực hiện cả những workflow đơn giản (tạo và đăng một video) lẫn những trải nghiệm mang tính tương tác cao hơn, nơi agent có thể tạo một ảnh mẫu trước, xin xác nhận của người dùng, rồi mới tiếp tục tạo video.

> **EN:**
> The agent can adapt its approach based on user feedback and preferences, something that would be difficult to achieve with a rigid workflow. This flexibility is what makes agents powerful for building dynamic, user-responsive applications.

**VI:** Agent có thể điều chỉnh cách tiếp cận dựa trên phản hồi và sở thích của người dùng — điều rất khó đạt được với một workflow cứng nhắc. Chính sự linh hoạt này giúp agent trở nên mạnh mẽ khi xây dựng các ứng dụng linh động, phản hồi tốt theo người dùng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we have taken a look at several different workflows, we are going to pivot and start to discuss agents. Understanding agents is easiest if you think back to workflows, specifically when we would actually use them. Workflows were most effective when we knew the precise series of steps required to complete a given task. Agents, on the other hand, are more effective when we don't really know exactly what steps are required. So in these scenarios, we give Claude a task and a set of tools. And then we rely upon Claude to create a plan to complete the task using the given tools. This flexibility around agents is what makes them really attractive for building. The thought process is that you can make an agent, make sure it works reasonably well, and then the agent can solve a wide variety of different tasks. However, there are some major drawbacks to this approach, which we will discuss in a little bit. A key aspect of agents is their ability to make use of tools in different combinations.

**VI [00:00]:** Sau khi đã xem qua một số workflow khác nhau, bây giờ chúng ta sẽ chuyển hướng và bắt đầu thảo luận về agent. Cách dễ nhất để hiểu agent là bạn hãy nhớ lại workflow, cụ thể là khi nào chúng ta thực sự dùng đến chúng. Workflow hiệu quả nhất khi chúng ta biết chính xác chuỗi các bước cần thiết để hoàn thành một tác vụ nào đó. Ngược lại, agent lại hiệu quả hơn khi chúng ta không thực sự biết rõ cần những bước nào. Vì vậy trong những tình huống này, chúng ta giao cho Claude một tác vụ cùng một tập hợp các công cụ. Sau đó, chúng ta để Claude tự lập kế hoạch hoàn thành tác vụ bằng những công cụ đã cho. Chính sự linh hoạt của agent khiến chúng trở nên rất hấp dẫn khi xây dựng ứng dụng. Ý tưởng ở đây là bạn có thể tạo ra một agent, đảm bảo nó hoạt động đủ tốt, và sau đó agent đó có thể giải quyết rất nhiều tác vụ khác nhau. Tuy nhiên, cách tiếp cận này cũng có một số nhược điểm lớn mà chúng ta sẽ bàn kỹ hơn ngay sau đây. Một khía cạnh then chốt của agent là khả năng sử dụng các công cụ theo nhiều cách kết hợp khác nhau.

> **EN [00:50]:** So to help you understand this, I want to think back to an earlier example that we went through earlier on inside this course, where we put together three different tools. We created tools like Get Current Date Time, Add duration to Date Time, and Set Reminder. Each of these tools were rather simple in nature, but Claude was able to combine them in different, kind of surprising ways to achieve a wide variety of different tasks that we might not really have planned out ahead of time. Let me show you some examples. So on the left hand side of this diagram, I've got some example tasks that we could feed into Claude along with those three different tools. And then on the right hand portion is a series of different tool calls that Claude might make to complete the given task. So for example, if we ask Claude what's the given time, easy enough, Claude can just call the get current date time tool by itself and answer the question. If we ask Claude what day of the week is in 11 days, it could first call get current date time and then add duration to date time.

**VI [00:50]:** Để giúp bạn hiểu rõ điều này, tôi muốn bạn nhớ lại một ví dụ trước đó trong khóa học này, nơi chúng ta đã ghép ba công cụ khác nhau lại với nhau. Chúng ta đã tạo các công cụ như Get Current Date Time, Add duration to Date Time và Set Reminder. Bản chất mỗi công cụ này đều khá đơn giản, nhưng Claude lại có thể kết hợp chúng theo nhiều cách khá bất ngờ để hoàn thành hàng loạt tác vụ khác nhau mà có thể chúng ta chưa hề tính trước. Để tôi chỉ cho bạn vài ví dụ. Ở phía bên trái của sơ đồ này, tôi có một vài tác vụ mẫu mà chúng ta có thể đưa cho Claude cùng với ba công cụ đó. Còn ở phần bên phải là chuỗi các tool call khác nhau mà Claude có thể thực hiện để hoàn thành từng tác vụ. Chẳng hạn, nếu chúng ta hỏi Claude bây giờ là mấy giờ, rất đơn giản, Claude chỉ cần tự gọi công cụ get current date time và trả lời câu hỏi. Nếu chúng ta hỏi Claude 11 ngày nữa là thứ mấy trong tuần, nó có thể gọi get current date time trước rồi sau đó gọi add duration to date time.

> **EN [01:42]:** If we ask Claude to say, set a reminder to go to the gym next Wednesday, Claude could first figure out the current day of the week, add a duration onto it, and then set a reminder for that particular day. Finally, Claude can also figure out when it needs some extra information in order to successfully call a tool. So if a user asks, when does my 90-day warranty expire? Well, there's really no guarantee that the user got the warranty today. So Claude might first ask the user for a bit of extra information, particularly when they actually obtain the warranty. Once the user gives them that information, then Claude can call add duration to date time and figure out when the warranty will expire. These are all examples of ways in which Claude can take a set of tools and combine them together in an interesting fashion in order to solve a given task. And this is going to lead us into our first big lesson or understanding around agents. And that is that the set of tools we provide to an agent need to be a reasonably abstract. And a great example of this and to help you understand what I really mean hereby abstract is to go back and look at Claude code and specifically some of the tools that are provided to it.

**VI [01:42]:** Nếu chúng ta yêu cầu Claude đặt lời nhắc đi tập gym vào thứ Tư tuần tới, trước tiên Claude có thể xác định hôm nay là thứ mấy, cộng thêm một khoảng thời gian vào đó, rồi đặt lời nhắc cho đúng ngày đó. Cuối cùng, Claude cũng có thể tự nhận ra khi nào nó cần thêm thông tin để gọi một công cụ cho chính xác. Ví dụ, nếu người dùng hỏi: gói bảo hành 90 ngày của tôi khi nào hết hạn? Thực tế đâu có gì đảm bảo rằng người dùng vừa nhận bảo hành vào hôm nay. Vì vậy Claude có thể hỏi thêm người dùng một chút thông tin trước, cụ thể là họ bắt đầu nhận bảo hành từ lúc nào. Khi người dùng cung cấp thông tin đó, Claude mới gọi add duration to date time để tính xem bảo hành sẽ hết hạn vào lúc nào. Tất cả đều là những ví dụ cho thấy Claude có thể lấy một tập hợp công cụ và kết hợp chúng lại theo cách thú vị để giải quyết một tác vụ cho trước. Và điều này dẫn chúng ta đến bài học lớn đầu tiên về agent: bộ công cụ chúng ta cung cấp cho một agent cần có mức độ trừu tượng hợp lý. Một ví dụ tuyệt vời để giúp bạn hiểu rõ tôi thực sự muốn nói gì với từ "trừu tượng" là quay lại nhìn vào Claude Code, cụ thể là một số công cụ được cung cấp cho nó.

> **EN [02:44]:** Claude Code gets access to a very small set of abstract tools. And when I say abstract, I mean generic or general or kind of vague in purpose. They are not hyper specialized in any way. So Claude Code gets access to tools like Bash in order to run commands, web fetch to fetch URL, write to create a file, and so on. And Claude Code can figure out how to modify and add features to an existing codebase in really amazing ways by combining together these different tools. Claude Code does not have access to hyper-specialized tools that just fulfill one very specific task in one specific scenario. So for example, on the right-hand side of this diagram, these are all tools that Claude Code notably does not have. So there is no refactor tool that will just magically refactor a file.

**VI [02:44]:** Claude Code chỉ được cấp quyền truy cập vào một tập rất nhỏ các công cụ trừu tượng. Khi nói trừu tượng, ý tôi là mang tính tổng quát, chung chung hoặc có mục đích khá mở. Chúng không hề bị chuyên biệt hóa quá mức theo bất kỳ cách nào. Vì thế Claude Code có các công cụ như Bash để chạy câu lệnh, web fetch để tải nội dung từ URL, write để tạo file, vân vân. Và Claude Code có thể tự tìm cách chỉnh sửa cũng như thêm tính năng vào một codebase sẵn có theo những cách thực sự ấn tượng bằng cách kết hợp các công cụ khác nhau này lại. Claude Code không có các công cụ siêu chuyên biệt chỉ làm đúng một việc cụ thể trong một kịch bản duy nhất. Ví dụ, ở phía bên phải của sơ đồ này là tất cả những công cụ mà Claude Code rõ ràng không hề có. Chẳng hạn như không có công cụ refactor nào có thể tự động refactor cả một file một cách thần kỳ.

> **EN [03:29]:** Instead, Claude Code should figure out how to make use of the tools on the left-hand side in order to refactor something. Likewise, there is no install dependencies tool. Instead, Claude Code needs to read files to understand the project configuration and then run the bash tool to run the appropriate command to install the dependencies. The lesson that we can take from this is that whenever we create an agent, we want to make sure that we provide reasonably abstract tools that Claude can somehow figure out how to piece together in order to achieve some goal. So for example, if we go back to our example of building some kind of social media video creation agent, we might provide it for different tools. One might be Bash, which would give it access to FFmpeg. That's a commonly used CLI tool that you can use to generate videos, given some input images or videos or text or audio and so on. We might also give it a generate image tool, a text to speech tool, just to augment the video generation process, and then finally, a post media tool so that it can take the generated content, whatever it made, and post that content to a social media account. Claude can use

**VI [03:29]:** Thay vào đó, Claude Code phải tự tìm cách sử dụng các công cụ ở phía bên trái để refactor một đoạn mã. Tương tự, cũng không có công cụ cài đặt dependencies. Thay vào đó, Claude Code cần đọc các file để hiểu cấu hình dự án rồi dùng công cụ bash để chạy câu lệnh phù hợp nhằm cài đặt dependencies. Bài học chúng ta rút ra được từ đây là bất cứ khi nào tạo một agent, chúng ta cần đảm bảo cung cấp các công cụ đủ trừu tượng để Claude có thể tự xoay xở ghép nối chúng lại nhằm đạt được mục tiêu đề ra. Chẳng hạn, nếu quay lại ví dụ xây dựng một agent tạo video mạng xã hội, chúng ta có thể cung cấp cho nó bốn công cụ khác nhau. Một công cụ có thể là Bash, giúp nó truy cập được FFmpeg — một công cụ CLI phổ biến dùng để tạo video từ ảnh, video, văn bản hoặc âm thanh đầu vào, vân vân. Chúng ta cũng có thể cấp cho nó công cụ generate image, công cụ text to speech để hỗ trợ quá trình tạo video, và cuối cùng là công cụ post media để lấy nội dung vừa tạo ra và đăng lên tài khoản mạng xã hội. Claude có thể sử dụng

> **EN [04:31]:** that set of tools in rather unexpected ways. So for example, it would enable a flow like what you see on the left-hand side, where a user might chat with our agent and ask it to create and post a video on Python programming. But this set of tools might also allow for more dynamic interactions with the user. For example, on the right-hand side, a user might ask for a video, but first ask the agent to generate a sample cover image to use in the video. Then our agent could first generate an image, show it to the user, get the user's approval, and then go into the video generation process.

**VI [04:31]:** bộ công cụ đó theo những cách khá bất ngờ. Chẳng hạn, nó sẽ cho phép một luồng xử lý như bạn thấy ở phía bên trái, nơi người dùng có thể trò chuyện với agent của chúng ta và yêu cầu tạo rồi đăng một video về lập trình Python. Tuy nhiên, bộ công cụ này cũng có thể mở ra những tương tác linh hoạt hơn với người dùng. Ví dụ, ở phía bên phải, người dùng có thể yêu cầu một video, nhưng trước tiên lại nhờ agent tạo một ảnh bìa mẫu để dùng trong video đó. Khi ấy, agent của chúng ta có thể tạo ảnh trước, hiển thị cho người dùng, nhận sự chấp thuận của người dùng, rồi mới tiến hành quy trình tạo video.
