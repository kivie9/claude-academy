# 11.3 — Chaining workflows
**Tiêu đề (VI):** Tạo chuỗi workflow
- **Khóa học:** Building with the Claude API · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287800
- **Bản tiếng Anh nguyên gốc:** [`03-chaining-workflows.en.md`](./03-chaining-workflows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Chaining workflows might seem obvious at first, but they're actually one of the most useful patterns you'll encounter when working with Claude. This approach becomes especially valuable when you're dealing with complex tasks or long prompts that Claude struggles to handle consistently.

**VI:** Chaining workflow thoạt nghe có vẻ hiển nhiên, nhưng thực chất đây lại là một trong những mẫu thiết kế (pattern) hữu ích nhất bạn sẽ gặp khi làm việc với Claude. Cách tiếp cận này đặc biệt giá trị khi bạn phải xử lý các tác vụ phức tạp hoặc những prompt dài mà Claude khó có thể đáp ứng một cách nhất quán.

## What is Workflow Chaining?
## Workflow Chaining là gì?

> **EN:**
> A chaining workflow breaks down a large, complex task into smaller, sequential subtasks. Instead of asking Claude to do everything at once, you split the work into focused steps that build on each other.

**VI:** Chaining workflow chia nhỏ một tác vụ lớn, phức tạp thành các tác vụ con (subtask) nhỏ hơn, thực hiện tuần tự. Thay vì yêu cầu Claude làm mọi thứ cùng một lúc, bạn tách công việc thành các bước tập trung và kế thừa lẫn nhau.

> **EN:**
> Here's a practical example: imagine you're building a social media marketing tool that creates and posts videos automatically. Rather than asking Claude to handle everything in one massive prompt, you could break it down like this:

**VI:** Hãy xem một ví dụ thực tế: tưởng tượng bạn đang xây dựng một công cụ tiếp thị mạng xã hội tự động tạo và đăng video. Thay vì yêu cầu Claude xử lý toàn bộ trong một prompt khổng lồ, bạn có thể chia nhỏ như sau:

> **EN:**
> - Find related trending topics on Twitter

**VI:** - Tìm các chủ đề đang thịnh hành liên quan trên Twitter

> **EN:**
> - Select the most interesting topic (using Claude)

**VI:** - Chọn chủ đề thú vị nhất (dùng Claude)

> **EN:**
> - Research the topic (using Claude)

**VI:** - Nghiên cứu về chủ đề đó (dùng Claude)

> **EN:**
> - Write a script for a short format video (using Claude)

**VI:** - Viết kịch bản cho một video dạng ngắn (dùng Claude)

> **EN:**
> - Use an AI avatar and text-to-speech to create a video

**VI:** - Sử dụng avatar AI và công nghệ chuyển văn bản thành giọng nói (text-to-speech) để tạo video

> **EN:**
> - Post the video to social media

**VI:** - Đăng video lên mạng xã hội

## Why Chain Instead of One Big Prompt?
## Tại sao nên tạo chuỗi thay vì dùng một prompt lớn?

> **EN:**
> You might wonder why not just combine all the Claude tasks into a single prompt. The key benefit is focus - when you give Claude one specific task at a time, it can concentrate on doing that task well rather than juggling multiple requirements simultaneously.

**VI:** Có thể bạn sẽ thắc mắc tại sao không gộp tất cả các tác vụ của Claude vào một prompt duy nhất. Lợi ích cốt lõi nằm ở sự tập trung — khi bạn giao cho Claude từng nhiệm vụ cụ thể một, nó có thể dồn toàn lực để làm tốt nhiệm vụ đó thay vì phải xoay xở cùng lúc với nhiều yêu cầu khác nhau.

> **EN:**
> The chaining approach offers several advantages:

**VI:** Cách tiếp cận tạo chuỗi mang lại nhiều lợi ích:

> **EN:**
> - Split large tasks into smaller, non-parallelizable subtasks

**VI:** - Chia nhỏ các tác vụ lớn thành những tác vụ con không thể chạy song song

> **EN:**
> - Optionally do non-LLM processing between each task

**VI:** - Tùy chọn thực hiện các bước xử lý không dùng LLM xen giữa mỗi tác vụ

> **EN:**
> - Keep Claude focused on one aspect of the overall task

**VI:** - Giúp Claude tập trung vào từng khía cạnh cụ thể của bài toán tổng thể

## The Long Prompt Problem
## Vấn đề với prompt dài

> **EN:**
> Here's where chaining becomes really valuable. You'll often encounter situations where you need Claude to write content with many specific constraints. Let's say you want Claude to write a technical article, and you specify that it should:

**VI:** Đây là lúc kỹ thuật tạo chuỗi thực sự phát huy giá trị. Bạn sẽ thường xuyên gặp những tình huống cần Claude viết nội dung với nhiều ràng buộc cụ thể. Giả sử bạn muốn Claude viết một bài báo kỹ thuật và đặt ra các yêu cầu sau:

> **EN:**
> - Not mention that it's written by an AI

**VI:** - Không đề cập rằng bài viết do AI tạo ra

> **EN:**
> - Avoid using emojis

**VI:** - Tránh sử dụng emoji

> **EN:**
> - Skip clichéd or overly casual language

**VI:** - Tránh ngôn ngữ sáo rỗng hoặc quá suồng sã

> **EN:**
> - Write in a professional, technical tone

**VI:** - Viết với văn phong kỹ thuật, chuyên nghiệp

> **EN:**
> Even with all these constraints clearly stated, Claude might still produce content that violates some of your rules. You might get back an article that still uses emojis, mentions AI authorship, or sounds unprofessional.

**VI:** Ngay cả khi đã nêu rõ toàn bộ các ràng buộc này, Claude vẫn có thể tạo ra nội dung vi phạm một số quy tắc của bạn. Bạn vẫn có thể nhận lại một bài viết có emoji, nhắc đến việc do AI viết, hoặc nghe thiếu chuyên nghiệp.

## The Chaining Solution
## Giải pháp bằng chaining

> **EN:**
> Instead of fighting with one massive prompt, use a two-step chaining approach:

**VI:** Thay vì vật lộn với một prompt khổng lồ, hãy sử dụng cách tiếp cận chaining hai bước:

> **EN:**
> Step 1: Send your initial prompt and accept that the first result might not be perfect. Claude will generate an article, but it might violate some of your constraints.

**VI:** Bước 1: Gửi prompt ban đầu của bạn và chấp nhận rằng kết quả đầu tiên có thể chưa hoàn hảo. Claude sẽ tạo ra một bài viết, nhưng có thể vẫn vi phạm một vài ràng buộc.

> **EN:**
> Step 2: Make a follow-up request that focuses specifically on fixing the issues. Provide the article Claude just wrote and give it targeted revision instructions:

**VI:** Bước 2: Gửi một yêu cầu tiếp theo tập trung riêng vào việc khắc phục các vấn đề đó. Cung cấp bài viết Claude vừa tạo cùng hướng dẫn chỉnh sửa cụ thể:

> **EN:**
> `Revise the article provided below.

**VI:** `Hãy chỉnh sửa lại bài viết được cung cấp dưới đây.

> **EN:**
> Follow these steps to rewrite the article:
> 1. Identify any location where the text identifies the author as an AI and remove them
> 2. Find and remove all emojis
> 3. Locate any cringey writing and replace it with text that would be written by a technical writer`

**VI:** Thực hiện theo các bước sau để viết lại bài viết:
1. Xác định mọi đoạn văn bản nhận tác giả là AI và loại bỏ chúng
2. Tìm và xóa toàn bộ emoji
3. Phát hiện các câu chữ sượng sùng, thiếu tự nhiên và thay thế bằng cách diễn đạt của một người viết tài liệu kỹ thuật`

> **EN:**
> This approach works because Claude can focus entirely on the revision task rather than trying to balance content creation with constraint adherence.

**VI:** Cách tiếp cận này hiệu quả vì Claude có thể tập trung hoàn toàn vào nhiệm vụ chỉnh sửa thay vì phải cân bằng giữa việc sáng tạo nội dung và tuân thủ hàng loạt ràng buộc.

## When to Use Chaining
## Khi nào nên sử dụng Chaining

> **EN:**
> Chaining workflows are particularly useful when:

**VI:** Chaining workflow đặc biệt hữu ích khi:

> **EN:**
> - You have complex tasks with multiple requirements

**VI:** - Bạn có các tác vụ phức tạp với nhiều yêu cầu

> **EN:**
> - Claude consistently ignores some constraints in long prompts

**VI:** - Claude liên tục bỏ qua một số ràng buộc trong các prompt dài

> **EN:**
> - You need to process or validate outputs between steps

**VI:** - Bạn cần xử lý hoặc kiểm tra tính hợp lệ của đầu ra giữa các bước

> **EN:**
> - You want to keep each interaction focused and manageable

**VI:** - Bạn muốn giữ cho mỗi lượt tương tác gọn gàng, tập trung và dễ kiểm soát

> **EN:**
> While chaining might seem like extra work, it often produces better results than trying to cram everything into a single prompt. The key is recognizing when a task is complex enough to benefit from being broken down into focused, sequential steps.

**VI:** Mặc dù chaining có vẻ tốn thêm công sức, nhưng nó thường cho kết quả tốt hơn nhiều so với việc cố nhồi nhét mọi thứ vào một prompt duy nhất. Điều quan trọng là nhận biết được khi nào một tác vụ đủ phức tạp để hưởng lợi từ việc chia nhỏ thành các bước tuần tự, tập trung.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next workflow that we're going to take a look at is going to seem a little bit obvious and simple, but trust me, this actually ends up being one of the most useful workflows around, specifically in one particular situation that you're going to run into very often. So let's get to it. Let's change up our application a little bit once again. We'll imagine that we are building a social media marketing tool. Users will be asked to enter a topic for when their social media accounts, kind of what the focus of their account is. Then the goal of our application is to generate and post some videos to their account. So here's how we might actually implement this. We don't really need a fancy agent with a ton of fancy tools to implement this. We can build out a workflow that will just go through a series of predefined steps one by one. So in step one, we might take whatever topic the user entered into that form and do a search for trending topics on Twitter. We could then take the list of topics and feed them all into Claude and ask Claude to select the most interesting topic.

**VI [00:00]:** Workflow tiếp theo mà chúng ta sẽ tìm hiểu thoạt nghe có vẻ hơi hiển nhiên và đơn giản, nhưng tin tôi đi, đây thực chất lại là một trong những workflow hữu ích nhất, đặc biệt trong một tình huống cụ thể mà bạn sẽ rất thường xuyên gặp phải. Nào, hãy cùng bắt đầu. Chúng ta hãy thay đổi ứng dụng ví dụ một chút nhé. Giả sử bạn đang xây dựng một công cụ tiếp thị mạng xã hội. Người dùng sẽ được yêu cầu nhập một chủ đề cho tài khoản mạng xã hội của họ, kiểu như định hướng nội dung chính của tài khoản. Mục tiêu của ứng dụng là tạo và đăng các video lên tài khoản đó. Đây là cách chúng ta có thể triển khai trên thực tế. Ta thực sự không cần đến một agent cầu kỳ với hàng tá tool phức tạp để làm việc này. Thay vào đó, ta có thể xây dựng một workflow chạy lần lượt qua một chuỗi các bước đã định sẵn. Ở bước một, ta có thể lấy chủ đề mà người dùng vừa nhập vào biểu mẫu đó và tìm kiếm các chủ đề đang thịnh hành trên Twitter. Sau đó, ta đưa toàn bộ danh sách chủ đề này cho Claude và yêu cầu Claude chọn ra chủ đề thú vị nhất.

> **EN [00:56]:** Then we could do a follow-up request to Claude asking to do some web research on the topic. Then once the research is complete, we could ask Claude to write a script for a short format video. Once we have the script, we could then use an AI avatar and some text-to-speech program to create an actual video and finally post that video off to social media. This is an example of a chaining workflow. In a chaining workflow, we take one large task, which was initially to generate some videos and post them to social media, and we break it up into a series of distinct steps. In our case, the subtasks were the individual calls that we sent off to Claude. We could have attempted to accomplish all three of these tasks inside of a single call off to Claude. So we could have just fed in a list of topics to Claude, asked it to select the most interesting topic, and research the topic, and write a script inside of a single prompt.

**VI [00:56]:** Tiếp theo, ta có thể gửi một yêu cầu nối tiếp cho Claude để nhờ tìm kiếm và nghiên cứu thông tin trên web về chủ đề đó. Khi đã nghiên cứu xong, ta lại yêu cầu Claude viết kịch bản cho một video dạng ngắn. Có kịch bản rồi, ta dùng avatar AI và một phần mềm chuyển văn bản thành giọng nói (text-to-speech) để tạo ra video hoàn chỉnh, và cuối cùng là đăng video đó lên mạng xã hội. Đây chính là một ví dụ về chaining workflow. Trong một chaining workflow, ta lấy một tác vụ lớn — ban đầu là tạo video và đăng lên mạng xã hội — rồi chia nhỏ thành một chuỗi các bước tách biệt. Trong trường hợp của chúng ta, các tác vụ con chính là từng lời gọi riêng lẻ gửi tới Claude. Đáng lẽ ra ta cũng có thể thử gộp cả ba nhiệm vụ này vào trong một lời gọi duy nhất tới Claude: đưa danh sách chủ đề vào, bảo Claude chọn chủ đề thú vị nhất, nghiên cứu về nó, rồi viết luôn kịch bản trong cùng một prompt.

> **EN [01:43]:** But by breaking this up into three separate calls, we allow Claude to focus on just one individual task at a time. Now, like I said, this probably seems like a kind of simple and obvious workflow, maybe not even worth discussing because it might be something you've already implemented in the past. But there's one very particular reason that I point out this workflow in particular because it actually ends up being on the most important workflow to understand to get quality outputs out of Claude consistently when using rather large prompts. So let me walk you through a little scenario. You might not have encountered this before, but I can almost guarantee that you will at some point in time. Let's imagine that you are making use of Claude to write an article on some given topic. You might initially just send in a very simple prompt to Claude and ask it to write an article, and then you might get back some results, and although it might be okay, there might be some aspects to it that you don't like.

**VI [01:43]:** Nhưng bằng cách tách ra thành ba lời gọi riêng biệt, chúng ta cho phép Claude tập trung vào đúng một nhiệm vụ tại một thời điểm. Như tôi đã nói, workflow này nghe có vẻ đơn giản và hiển nhiên, thậm chí không đáng để bàn đến vì có thể bạn đã từng áp dụng nó trước đây rồi. Nhưng có một lý do rất cụ thể khiến tôi nhấn mạnh vào workflow này: trên thực tế, đây là workflow quan trọng bậc nhất cần nắm vững để thu được kết quả đầu ra chất lượng một cách ổn định từ Claude khi sử dụng các prompt khá dài. Hãy để tôi dẫn bạn qua một tình huống nhỏ. Có thể bạn chưa gặp phải chuyện này bao giờ, nhưng tôi gần như chắc chắn rằng đến một lúc nào đó bạn sẽ gặp. Hãy tưởng tượng bạn đang dùng Claude để viết một bài báo về một chủ đề nhất định. Ban đầu, bạn có thể chỉ gửi một prompt rất đơn giản yêu cầu Claude viết bài, rồi nhận lại kết quả — dù nhìn chung tạm ổn nhưng vẫn có vài điểm bạn không ưng ý.

> **EN [02:34]:** So you might initially find that Claude might be mentioning the fact that it is an AI authoring the article, which you probably don't want. It might make excessive use of emojis, which you might not want. And it might use a little bit cliched language all over the place, which, again, you might not want. And so over time, as you start to develop this prompt, you might eventually set up a big long list of things that you tell Claude to just not do it all. But inevitably, Claude might eventually, no matter how many times you repeat these items, Claude might give you back a response that seems to somehow always use emojis, mention the fact that it has been written by an AI, and just generally have kind of a cringey, non-professional tone to it.

**VI [02:34]:** Chẳng hạn, ban đầu bạn có thể thấy Claude nhắc đến việc mình là AI viết bài — điều mà có lẽ bạn không muốn. Nó có thể dùng quá nhiều emoji, hoặc dùng ngôn ngữ hơi sáo rỗng khắp bài viết — những điều bạn cũng không hề mong muốn. Thế là theo thời gian, khi tinh chỉnh prompt này, bạn dần lập ra một danh sách dài dằng dặc những thứ dặn Claude tuyệt đối không được làm. Nhưng rồi gần như không thể tránh khỏi: bất kể bạn lặp lại những yêu cầu đó bao nhiêu lần, đến một lúc nào đó Claude vẫn trả về một câu trả lời kiểu gì cũng dính emoji, nhắc đến việc do AI viết, và nhìn chung có giọng văn hơi sượng sùng, thiếu chuyên nghiệp.

> **EN [03:12]:** And Claude might persist in writing an article like this, no matter how many times you repeat these constraints or things that Claude should not do. So to address this problem, you can use a very simple prompt-chaining workflow. Here's what you might do. You might feed in that initial long prompt that has all these constraints in it, and then just accept that you are going to get back some initial article that doesn't really fit the bill of what you're looking for. Claude might inevitably decide to violate some of the different constraints you laid out. To fix those issues, you could then make a follow-up request back to Claude, providing the article that Claude just wrote. And underneath the article, you could ask Claude to rewrite the article in some particular way. So you could say, find any location where the author identifies as an AI and remove that mention, find and remove all emojis, and then write the text in a way that a professional technical writer would do it. By using this chaining workflow and breaking the task up into multiple steps, you allow Claude to focus much more on each individual task presented to it. So even though it might not really satisfy all the requirements you put into the long prompt originally, the follow-up prompt allows Claude to focus

**VI [03:12]:** Và Claude vẫn có thể tiếp tục viết ra một bài viết kiểu như vậy, bất kể bạn lặp đi lặp lại các ràng buộc hay những điều Claude không nên làm bao nhiêu lần đi nữa. Để giải quyết vấn đề này, bạn có thể áp dụng một quy trình prompt chaining rất đơn giản. Bạn có thể thực hiện như sau: đưa vào prompt dài ban đầu chứa toàn bộ các ràng buộc đó, rồi chấp nhận rằng bài viết ban đầu nhận lại sẽ chưa thực sự đáp ứng đúng kỳ vọng của bạn. Việc Claude vi phạm một vài ràng buộc khác nhau mà bạn đã đặt ra gần như là điều khó tránh khỏi. Để khắc phục các vấn đề đó, bạn có thể gửi thêm một yêu cầu tiếp nối tới Claude, kèm theo bài viết mà Claude vừa tạo. Và bên dưới bài viết đó, bạn yêu cầu Claude viết lại bài theo một cách cụ thể nào đó. Chẳng hạn, bạn có thể yêu cầu: tìm mọi chỗ tác giả tự nhận là AI và xóa chi tiết đó đi, tìm và xóa toàn bộ emoji, rồi viết lại văn bản theo đúng văn phong của một người viết tài liệu kỹ thuật chuyên nghiệp. Bằng cách sử dụng quy trình prompt chaining này và chia nhỏ tác vụ thành nhiều bước, bạn giúp Claude tập trung hơn rất nhiều vào từng nhiệm vụ riêng lẻ được giao. Vì vậy, dù kết quả có thể chưa đáp ứng hết mọi yêu cầu bạn đặt ra trong prompt dài ban đầu, prompt tiếp theo sẽ giúp Claude tập trung

> **EN [04:16]:** on just the restrictions that you really care about, and will hopefully rewrite the article in a style that you are really looking for. So once again, even though prompt chaining seems like something kind of obvious and simple, this does end up being something that you're going to use rather often, anytime that you have a task for Claude with many constraints, and Claude doesn't seem to be always following those constraints as much as you might expect.

**VI [04:16]:** vào đúng những giới hạn mà bạn thực sự quan tâm, và nhiều khả năng sẽ viết lại bài viết theo đúng phong cách bạn mong muốn. Một lần nữa, dù prompt chaining nghe có vẻ khá hiển nhiên và đơn giản, đây lại là kỹ thuật bạn sẽ sử dụng rất thường xuyên — bất cứ khi nào bạn giao cho Claude một tác vụ có nhiều ràng buộc mà Claude dường như không phải lúc nào cũng tuân thủ đầy đủ như bạn kỳ vọng.
