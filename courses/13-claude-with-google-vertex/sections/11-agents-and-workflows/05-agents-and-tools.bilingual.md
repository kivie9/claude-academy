# 11.5 — Agents and tools
**Tiêu đề (VI):** Agent và công cụ
- **Khóa học:** Claude on Google Cloud · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289243
- **Bản tiếng Anh nguyên gốc:** [`05-agents-and-tools.en.md`](./05-agents-and-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Agents represent a shift from the structured workflows we've explored earlier. While workflows excel when you know the exact steps needed to complete a task, agents shine when the path forward isn't clear. Instead of defining a rigid sequence, you give Claude a goal and a set of tools, then let it figure out how to combine those tools to achieve the objective.

**VI:** Các agent đánh dấu một bước chuyển mình so với các workflow có cấu trúc mà chúng ta đã tìm hiểu trước đó. Trong khi workflow phát huy thế mạnh khi bạn đã biết chính xác từng bước cần thực hiện để hoàn thành tác vụ, thì agent lại tỏa sáng khi hướng đi phía trước chưa rõ ràng. Thay vì định nghĩa một trình tự cứng nhắc, bạn giao cho Claude một mục tiêu cùng tập hợp các tool, rồi để Claude tự tìm cách kết hợp chúng nhằm đạt được mục tiêu đề ra.

> **EN:**
> This flexibility makes agents attractive for developers. You can build an agent once, ensure it works reasonably well, and then deploy it to handle a wide variety of tasks. However, this approach comes with significant drawbacks around reliability and cost that we'll explore later.

**VI:** Sự linh hoạt này khiến các agent trở nên hấp dẫn đối với lập trình viên. Bạn có thể xây dựng một agent một lần, đảm bảo nó hoạt động tương đối ổn định, rồi triển khai để xử lý đa dạng các tác vụ khác nhau. Tuy nhiên, hướng tiếp cận này đi kèm những hạn chế đáng kể về độ tin cậy và chi phí mà chúng ta sẽ tìm hiểu sau.

## How Tools Make the Agent
## Cách công cụ tạo nên Agent

> **EN:**
> The real power of agents lies in their ability to combine simple tools in unexpected ways. Consider a basic set of datetime tools we covered earlier in the course:

**VI:** Sức mạnh thực sự của agent nằm ở khả năng kết hợp những tool đơn giản theo những cách đầy bất ngờ. Hãy xem xét bộ tool xử lý ngày giờ cơ bản mà chúng ta đã đề cập trước đó trong khóa học:

> **EN:**
> - `get_current_datetime` - Returns the current date and time

**VI:** - `get_current_datetime` - Trả về ngày và giờ hiện tại

> **EN:**
> - `add_duration_to_datetime` - Adds time to a given date

**VI:** - `add_duration_to_datetime` - Cộng thêm khoảng thời gian vào một ngày cho trước

> **EN:**
> - `set_reminder` - Creates a reminder for a specific time

**VI:** - `set_reminder` - Tạo lời nhắc cho một thời điểm cụ thể

> **EN:**
> Each tool is simple on its own, but Claude can combine them to handle diverse requests:

**VI:** Mỗi tool khi đứng riêng đều rất đơn giản, nhưng Claude có thể kết hợp chúng để xử lý nhiều yêu cầu đa dạng:

> **EN:**
> For "What's the time?", Claude simply calls `get_current_datetime`. For "What day of the week is it in 11 days?", it chains `get_current_datetime` followed by `add_duration_to_datetime`. More complex requests like "Set a reminder to go to the gym next Wednesday" require all three tools in sequence.

**VI:** Với câu hỏi "Bây giờ là mấy giờ?", Claude chỉ cần gọi `get_current_datetime`. Với "11 ngày nữa là thứ mấy?", Claude gọi nối tiếp `get_current_datetime` rồi đến `add_duration_to_datetime`. Những yêu cầu phức tạp hơn như "Đặt lời nhắc đi tập gym vào thứ Tư tuần sau" đòi hỏi phải dùng tuần tự cả ba tool.

> **EN:**
> Claude can even recognize when it needs additional information. When asked "When does my 90-day warranty expire?", it first asks the user when they obtained the warranty, then uses that information with `add_duration_to_datetime` to calculate the expiration date.

**VI:** Claude thậm chí có thể nhận biết khi nào mình cần thêm thông tin. Khi được hỏi "Bảo hành 90 ngày của tôi khi nào hết hạn?", trước tiên Claude sẽ hỏi người dùng xem họ nhận bảo hành từ khi nào, sau đó dùng thông tin đó cùng `add_duration_to_datetime` để tính ra ngày hết hạn.

## Tools Should Be Abstract
## Công cụ nên có tính trừu tượng

> **EN:**
> The key insight for building effective agents is providing reasonably abstract tools rather than hyper-specialized ones. Claude Code demonstrates this principle perfectly.

**VI:** Điểm mấu chốt để xây dựng agent hiệu quả là cung cấp các công cụ có mức độ trừu tượng hợp lý thay vì các công cụ quá chuyên biệt. Claude Code minh họa hoàn hảo cho nguyên tắc này.

> **EN:**
> Claude Code has access to generic, flexible tools:

**VI:** Claude Code có quyền truy cập vào các tool tổng quát và linh hoạt:

> **EN:**
> - `bash` - Run commands

**VI:** - `bash` - Chạy câu lệnh

> **EN:**
> - `glob` - Find files

**VI:** - `glob` - Tìm kiếm file

> **EN:**
> - `grep` - Search file contents

**VI:** - `grep` - Tìm kiếm nội dung trong file

> **EN:**
> - `read` - Read a file

**VI:** - `read` - Đọc file

> **EN:**
> - `write` - Create a file

**VI:** - `write` - Tạo file

> **EN:**
> - `edit` - Edit a file

**VI:** - `edit` - Chỉnh sửa file

> **EN:**
> - `webfetch` - Fetch a URL

**VI:** - `webfetch` - Tải nội dung từ một URL

> **EN:**
> Notice what Claude Code doesn't have - specialized tools like "Refactor" or "Run Tests" or "Install Dependencies". Instead, it figures out how to accomplish these tasks by combining the basic tools available. To install dependencies, it reads project files to understand the configuration, then uses bash to run the appropriate installation commands.

**VI:** Hãy chú ý đến những gì Claude Code không có — đó là các tool chuyên biệt như "Refactor" (tái cấu trúc mã), "Run Tests" (chạy kiểm thử) hay "Install Dependencies" (cài đặt thư viện phụ thuộc). Thay vào đó, Claude Code tự tìm cách hoàn thành các tác vụ này bằng cách kết hợp những tool cơ bản sẵn có. Để cài đặt các gói phụ thuộc, nó đọc các file của dự án để nắm rõ cấu hình, rồi dùng bash để chạy các lệnh cài đặt phù hợp.

## Best Practice: Provide Reasonably Abstract Tools
## Thực hành tốt nhất: Cung cấp các tool có mức độ trừu tượng hợp lý

> **EN:**
> When building agents, focus on tools that Claude can combine creatively rather than tools that solve one specific problem. Consider a social media video creation agent:

**VI:** Khi xây dựng agent, hãy tập trung vào những tool mà Claude có thể kết hợp một cách sáng tạo thay vì các tool chỉ giải quyết một bài toán cụ thể. Hãy xét một agent tạo video cho mạng xã hội:

> **EN:**
> Effective tools for this agent might include:

**VI:** Các tool hiệu quả cho agent này có thể bao gồm:

> **EN:**
> - `bash` - Provides access to FFMPEG for video processing

**VI:** - `bash` - Cho phép sử dụng FFMPEG để xử lý video

> **EN:**
> - `generate_image` - Creates images from text prompts

**VI:** - `generate_image` - Tạo hình ảnh từ text prompt

> **EN:**
> - `text_to_speech` - Converts text to audio

**VI:** - `text_to_speech` - Chuyển văn bản thành âm thanh

> **EN:**
> - `post_media` - Publishes content to social media

**VI:** - `post_media` - Đăng tải nội dung lên mạng xã hội

> **EN:**
> This tool set enables both simple and complex interactions. A user might request "Create and post a video on Python programming," and the agent handles everything automatically. Alternatively, the interaction could be more collaborative:

**VI:** Bộ tool này hỗ trợ tốt cả những tương tác đơn giản lẫn phức tạp. Người dùng có thể yêu cầu "Hãy tạo và đăng một video về lập trình Python", và agent sẽ tự động xử lý toàn bộ quy trình. Hoặc quá trình tương tác có thể mang tính phối hợp chặt chẽ hơn:

> **EN:**
> The user might say "I want you to make a video on Python, but first I want to pick out an initial image for the video." The agent can generate a sample image, show it to the user for approval, then proceed with video creation once confirmed.

**VI:** Người dùng có thể nói "Tôi muốn bạn làm một video về Python, nhưng trước tiên tôi muốn chọn một hình ảnh mở đầu cho video." Agent có thể tạo ra một ảnh mẫu, đưa cho người dùng xem để duyệt, rồi mới tiếp tục tạo video sau khi được xác nhận.

> **EN:**
> This flexibility emerges naturally from providing the right level of abstraction in your tools. Each tool should be general enough to be useful in multiple contexts, but specific enough to accomplish meaningful work when combined with others.

**VI:** Sự linh hoạt này hình thành một cách tự nhiên khi bạn chọn đúng mức độ trừu tượng cho các tool của mình. Mỗi tool cần đủ tổng quát để hữu ích trong nhiều ngữ cảnh khác nhau, nhưng cũng đủ cụ thể để hoàn thành công việc có giá trị khi kết hợp với các tool khác.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we have taken a look at several different workflows, we are going to pivot and start to discuss agents. Understanding agents is easiest if you think back to workflows, specifically when we would actually use them. Workflows were most effective when we knew the precise series of steps required to complete a given task. Agents, on the other hand, are more effective when we don't really know exactly what steps are required. So in these scenarios, we give Claude a task and a set of tools. And then we rely upon Claude to create a plan to complete the task using the given tools. This flexibility around agents is what makes them really attractive for building. The thought process is that you can make an agent, make sure it works reasonably well, and then the agent can solve a wide variety of different tasks. However, there are some major drawbacks to this approach, which we will discuss in a little bit. A key aspect of agents is their ability to make use of tools in different combinations.

**VI [00:00]:** Sau khi đã xem qua một số workflow khác nhau, bây giờ chúng ta sẽ chuyển hướng và bắt đầu thảo luận về agent. Cách dễ nhất để hiểu agent là bạn hãy nhớ lại workflow, cụ thể là khi nào chúng ta thực sự dùng đến chúng. Workflow hiệu quả nhất khi chúng ta biết chính xác chuỗi các bước cần thiết để hoàn thành một tác vụ nào đó. Ngược lại, agent lại hiệu quả hơn khi chúng ta không thực sự biết rõ cần những bước nào. Vì vậy trong những tình huống này, chúng ta giao cho Claude một tác vụ cùng một tập hợp các công cụ. Sau đó, chúng ta để Claude tự lập kế hoạch hoàn thành tác vụ bằng những công cụ đã cho. Chính sự linh hoạt của agent khiến chúng trở nên rất hấp dẫn khi xây dựng ứng dụng. Ý tưởng ở đây là bạn có thể tạo ra một agent, đảm bảo nó hoạt động đủ tốt, và sau đó agent đó có thể giải quyết rất nhiều tác vụ khác nhau. Tuy nhiên, cách tiếp cận này cũng có một số nhược điểm lớn mà chúng ta sẽ bàn kỹ hơn ngay sau đây. Một khía cạnh then chốt của agent là khả năng sử dụng các công cụ theo nhiều cách kết hợp khác nhau.

> **EN [00:50]:** So to help you understand this, I want to think back to an earlier example that we went through earlier on inside this course, where we put together three different tools. We created tools like Get Current Date Time, Add Duration to Date Time, and Set Reminder. Each of these tools were rather simple in nature, but Claude was able to combine them in different, kind of surprising ways to achieve a wide variety of different tasks that we might not really have planned out ahead of time. Let me show you some examples. So on the left hand side of this diagram, I've got some example tasks that we could feed into Claude along with those three different tools. And then on the right hand portion is a series of different tool calls that Claude might make to complete the given task. So for example, if we ask Claude what's the given time, easy enough, Claude can just call the Get Current Date Time tool by itself and answer the question. If we ask Claude what day of the week is in 11 days, it could first call Get Current Date Time and then Add Duration to Date Time.

**VI [00:50]:** Để giúp bạn hiểu rõ điều này, hãy nhớ lại một ví dụ trước đó mà chúng ta đã cùng đi qua trong khóa học, nơi chúng ta kết hợp ba tool khác nhau. Chúng ta đã tạo ra các tool như Get Current Date Time, Add Duration to Date Time và Set Reminder. Bản chất mỗi tool này đều khá đơn giản, nhưng Claude lại có thể kết hợp chúng theo nhiều cách khá bất ngờ để hoàn thành đa dạng các tác vụ mà có lẽ chúng ta chưa từng dự tính trước. Để tôi chỉ cho bạn một vài ví dụ. Ở phía bên trái của sơ đồ này, tôi có một số tác vụ mẫu mà chúng ta có thể đưa cho Claude cùng với ba tool đó. Còn ở phần bên phải là chuỗi các tool call khác nhau mà Claude có thể thực hiện để hoàn thành tác vụ được giao. Chẳng hạn, nếu chúng ta hỏi Claude bây giờ là mấy giờ, rất đơn giản, Claude chỉ cần tự gọi mỗi tool Get Current Date Time rồi trả lời câu hỏi. Nếu chúng ta hỏi Claude 11 ngày nữa là thứ mấy trong tuần, trước tiên Claude có thể gọi Get Current Date Time, sau đó gọi tiếp Add Duration to Date Time.

> **EN [01:42]:** If we ask Claude to say, set a reminder to go to the gym next Wednesday, Claude could first figure out the current day of the week, add a duration onto it, and then Set Reminder for that particular day. Finally, Claude can also figure out when it needs some extra information in order to successfully call a tool. So if a user asks, when does my 90-day warranty expire? Well, there's really no guarantee that the user got the warranty today. So Claude might first ask the user for a bit of extra information, particularly when they actually obtain the warranty. Once the user gives them that information, then Claude can call Add Duration to Date Time and figure out when the warranty will expire. These are all examples of ways in which Claude can take a set of tools and combine them together in an interesting fashion in order to solve a given task. And this is going to lead us into our first big lesson or understanding around agents. And that is that the set of tools we provide to an agent need to be a reasonably abstract. And a great example of this and to help you understand what I really mean hereby abstract is to go back and look at Claude code and specifically some of the tools that are provided to it.

**VI [01:42]:** Nếu chúng ta yêu cầu Claude đặt lời nhắc đi tập gym vào thứ Tư tuần sau, trước tiên Claude có thể xác định ngày hiện tại trong tuần, cộng thêm một khoảng thời gian vào đó, rồi gọi Set Reminder cho ngày cụ thể ấy. Cuối cùng, Claude cũng có thể tự nhận ra khi nào mình cần thêm thông tin để gọi tool thành công. Vì vậy, nếu người dùng hỏi: bảo hành 90 ngày của tôi khi nào hết hạn? Thực tế đâu có gì đảm bảo rằng người dùng bắt đầu nhận bảo hành từ hôm nay. Do đó, Claude có thể hỏi người dùng thêm một chút thông tin trước, cụ thể là thời điểm họ thực sự nhận bảo hành. Khi người dùng cung cấp thông tin đó, Claude mới gọi Add Duration to Date Time và tính ra thời điểm bảo hành hết hạn. Đây đều là những ví dụ cho thấy cách Claude có thể lấy một tập hợp tool và kết hợp chúng một cách khéo léo để giải quyết một tác vụ cho trước. Và điều này dẫn chúng ta đến bài học quan trọng đầu tiên về agent: tập hợp tool mà chúng ta cung cấp cho một agent cần có mức độ trừu tượng hợp lý. Một ví dụ tuyệt vời giúp bạn hiểu rõ tôi thực sự muốn nói gì về tính trừu tượng ở đây là quay lại nhìn vào Claude Code, cụ thể là một số tool được cung cấp cho nó.

> **EN [02:44]:** Claude Code gets access to a very small set of abstract tools. And when I say abstract, I mean generic or general or kind of vague in purpose. They are not hyper specialized in any way. So Claude Code gets access to tools like Bash in order to run commands, web fetch to fetch URL, write to create a file, and so on. And Claude Code can figure out how to modify and add features to an existing codebase in really amazing ways by combining together these different tools. Claude Code does not have access to hyper-specialized tools that just fulfill one very specific task in one specific scenario. So for example, on the right-hand side of this diagram, these are all tools that Claude Code notably does not have. So there is no refactor tool that will just magically refactor a file.

**VI [02:44]:** Claude Code chỉ được cấp quyền truy cập vào một tập rất nhỏ các công cụ trừu tượng. Khi nói trừu tượng, ý tôi là mang tính tổng quát, chung chung hoặc có mục đích khá mở. Chúng không hề bị chuyên biệt hóa quá mức theo bất kỳ cách nào. Vì thế Claude Code có các công cụ như Bash để chạy câu lệnh, web fetch để tải nội dung từ URL, write để tạo file, vân vân. Và Claude Code có thể tự tìm cách chỉnh sửa cũng như thêm tính năng vào một codebase sẵn có theo những cách thực sự ấn tượng bằng cách kết hợp các công cụ khác nhau này lại. Claude Code không có các công cụ siêu chuyên biệt chỉ làm đúng một việc cụ thể trong một kịch bản duy nhất. Ví dụ, ở phía bên phải của sơ đồ này là tất cả những công cụ mà Claude Code rõ ràng không hề có. Chẳng hạn như không có công cụ refactor nào có thể tự động refactor cả một file một cách thần kỳ.

> **EN [03:29]:** Instead, Claude Code should figure out how to make use of the tools on the left-hand side in order to refactor something. Likewise, there is no install dependencies tool. Instead, Claude Code needs to read files to understand the project configuration and then run the Bash tool to run the appropriate command to install the dependencies. The lesson that we can take from this is that whenever we create an agent, we want to make sure that we provide reasonably abstract tools that Claude can somehow figure out how to piece together in order to achieve some goal. So for example, if we go back to our example of building some kind of social media video creation agent, we might provide it for different tools. One might be Bash, which would give it access to FFmpeg. That's a commonly used CLI tool that you can use to generate videos, given some input images or videos or text or audio and so on. We might also give it a Generate Image tool, a text to speech tool, just to augment the video generation process, and then finally, a Post Media tool so that it can take the generated content, whatever it made, and post that content to a social media account. Claude can use

**VI [03:29]:** Thay vào đó, Claude Code phải tự tìm cách tận dụng các tool ở phía bên trái để thực hiện refactor mã nguồn. Tương tự, cũng không hề có tool cài đặt thư viện phụ thuộc nào cả. Thay vào đó, Claude Code cần đọc các file để nắm cấu hình dự án rồi chạy tool Bash để thực thi câu lệnh phù hợp nhằm cài đặt các gói phụ thuộc. Bài học chúng ta có thể rút ra từ đây là bất cứ khi nào tạo một agent, chúng ta cần đảm bảo cung cấp các tool có mức độ trừu tượng hợp lý để Claude có thể tự xâu chuỗi chúng lại nhằm đạt được mục tiêu đề ra. Chẳng hạn, nếu quay lại ví dụ xây dựng một agent tạo video cho mạng xã hội, chúng ta có thể cung cấp cho nó bốn tool khác nhau. Một tool có thể là Bash, cho phép truy cập vào FFmpeg — một CLI tool phổ biến dùng để tạo video từ các hình ảnh, video, văn bản hay âm thanh đầu vào. Chúng ta cũng có thể cấp cho nó tool Generate Image và tool text-to-speech để hỗ trợ quá trình tạo video, rồi cuối cùng là tool Post Media để lấy nội dung vừa tạo và đăng tải lên tài khoản mạng xã hội. Claude có thể sử dụng

> **EN [04:31]:** that set of tools in rather unexpected ways. So for example, it would enable a flow like what you see on the left-hand side, where a user might chat with our agent and ask it to create and post a video on Python programming. But this set of tools might also allow for more dynamic interactions with the user. For example, on the right-hand side, a user might ask for a video, but first ask the agent to generate a sample cover image to use in the video. Then our agent could first generate an image, show it to the user, get the user's approval, and then go into the video generation process.

**VI [04:31]:** bộ công cụ đó theo những cách khá bất ngờ. Chẳng hạn, nó sẽ cho phép một luồng xử lý như bạn thấy ở phía bên trái, nơi người dùng có thể trò chuyện với agent của chúng ta và yêu cầu tạo rồi đăng một video về lập trình Python. Tuy nhiên, bộ công cụ này cũng có thể mở ra những tương tác linh hoạt hơn với người dùng. Ví dụ, ở phía bên phải, người dùng có thể yêu cầu một video, nhưng trước tiên lại nhờ agent tạo một ảnh bìa mẫu để dùng trong video đó. Khi ấy, agent của chúng ta có thể tạo ảnh trước, hiển thị cho người dùng, nhận sự chấp thuận của người dùng, rồi mới tiến hành quy trình tạo video.
