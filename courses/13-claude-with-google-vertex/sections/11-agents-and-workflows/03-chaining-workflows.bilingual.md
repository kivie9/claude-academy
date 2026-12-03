# 11.3 — Chaining workflows
**Tiêu đề (VI):** Tạo chuỗi workflow
- **Khóa học:** Claude on Google Cloud · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289239
- **Bản tiếng Anh nguyên gốc:** [`03-chaining-workflows.en.md`](./03-chaining-workflows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Chaining workflows might seem obvious at first, but they're actually one of the most useful patterns you'll encounter when working with Claude. This approach becomes especially valuable when dealing with complex tasks or when Claude isn't consistently following all your constraints.

**VI:** Chaining workflow (luồng xử lý nối chuỗi) thoạt nhìn có vẻ hiển nhiên, nhưng thực tế lại là một trong những mẫu thiết kế hữu ích nhất khi làm việc với Claude. Cách tiếp cận này đặc biệt giá trị khi bạn xử lý các tác vụ phức tạp hoặc khi Claude không tuân thủ nhất quán mọi ràng buộc bạn đặt ra.

## What is Chaining?
## Chaining là gì?

> **EN:**
> A chaining workflow breaks down one large task into smaller, sequential subtasks. Instead of asking Claude to handle everything at once, you split the work across multiple focused requests.

**VI:** Chaining workflow chia nhỏ một tác vụ lớn thành các tác vụ con tuần tự. Thay vì yêu cầu Claude xử lý mọi thứ cùng một lúc, bạn tách công việc ra thành nhiều yêu cầu tập trung vào từng phần.

> **EN:**
> Here's a practical example: imagine building a social media marketing tool that creates and posts videos. Rather than one massive prompt, you could chain together these steps:

**VI:** Ví dụ thực tế: hãy hình dung bạn đang xây dựng một công cụ tiếp thị mạng xã hội có khả năng tạo và đăng video. Thay vì dùng một prompt khổng lồ, bạn có thể xâu chuỗi các bước sau:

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

> **EN:**
> The key benefits of this approach:

**VI:** Những lợi ích chính của cách tiếp cận này:

> **EN:**
> - Split large tasks into smaller, non-parallelizable subtasks

**VI:** - Chia nhỏ các tác vụ lớn thành những tác vụ con không thể chạy song song

> **EN:**
> - Optionally do non-LLM processing between each task

**VI:** - Tùy chọn thực hiện các bước xử lý không dùng LLM xen giữa mỗi tác vụ

> **EN:**
> - Keep Claude focused on one aspect of the overall task

**VI:** - Giúp Claude tập trung vào từng khía cạnh cụ thể của bài toán tổng thể

## The Real-World Problem Chaining Solves
## Bài toán thực tế mà Chaining giải quyết

> **EN:**
> Here's where chaining becomes invaluable: dealing with constraint violations in complex prompts.

**VI:** Đây là lúc chaining trở nên cực kỳ giá trị: xử lý tình trạng vi phạm ràng buộc trong các prompt phức tạp.

> **EN:**
> Picture this scenario: you're using Claude to write technical articles. You start with a simple prompt, but the output isn't quite right. Claude might mention it's an AI, use too many emojis, or write in a cringey tone. So you add constraints to your prompt.

**VI:** Hãy hình dung kịch bản sau: bạn dùng Claude để viết các bài viết kỹ thuật. Bạn bắt đầu bằng một prompt đơn giản, nhưng kết quả chưa thật sự ổn. Claude có thể tự nhận mình là AI, dùng quá nhiều emoji, hoặc viết với giọng điệu thiếu tự nhiên. Vì thế, bạn thêm các ràng buộc vào prompt.

> **EN:**
> Over time, your prompt grows into a long list of "DO NOT" instructions. But no matter how many constraints you add, Claude sometimes still violates them - using emojis, mentioning it's an AI, or maintaining that unprofessional tone.

**VI:** Theo thời gian, prompt của bạn phình to thành một danh sách dài các chỉ dẫn "KHÔNG ĐƯỢC LÀM". Nhưng dù bạn có thêm bao nhiêu ràng buộc đi nữa, đôi khi Claude vẫn vi phạm — vẫn chèn emoji, tự nhận là AI, hoặc giữ nguyên giọng văn thiếu chuyên nghiệp đó.

## The Chaining Solution
## Giải pháp bằng chaining

> **EN:**
> Instead of fighting this in one massive prompt, use a two-step chaining approach:

**VI:** Thay vì cố giải quyết vấn đề này trong một prompt đồ sộ duy nhất, hãy dùng cách tiếp cận chaining hai bước:

> **EN:**
> - First request: Send your original prompt with all constraints, accepting that you'll get an imperfect article

**VI:** - Yêu cầu đầu tiên: Gửi prompt gốc kèm đầy đủ các ràng buộc, chấp nhận rằng bạn sẽ nhận được một bài viết chưa hoàn hảo

> **EN:**
> - Second request: Ask Claude to revise the article with specific, focused instructions

**VI:** - Yêu cầu thứ hai: Nhờ Claude chỉnh sửa lại bài viết với các chỉ dẫn cụ thể và tập trung

> **EN:**
> Your follow-up prompt might look like:

**VI:** Prompt tiếp nối của bạn có thể trông như sau:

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
> This approach works because it allows Claude to focus on one specific aspect at a time. Even if the initial response doesn't satisfy all your requirements, the follow-up prompt gives Claude a clear, focused task for improvement.

**VI:** Cách làm này hiệu quả vì nó cho phép Claude tập trung vào từng khía cạnh cụ thể tại một thời điểm. Ngay cả khi phản hồi ban đầu chưa đáp ứng hết mọi yêu cầu, prompt tiếp nối sẽ giao cho Claude một nhiệm vụ rõ ràng, có trọng tâm để cải thiện.

## When to Use Chaining
## Khi nào nên sử dụng Chaining

> **EN:**
> Chaining workflows are particularly useful when:

**VI:** Chaining workflow đặc biệt hữu ích khi:

> **EN:**
> - You have a complex task with many constraints

**VI:** - Bạn có một tác vụ phức tạp với nhiều ràng buộc

> **EN:**
> - Claude isn't consistently following all your requirements

**VI:** - Claude không tuân thủ nhất quán tất cả yêu cầu của bạn

> **EN:**
> - You want to process or validate outputs between steps

**VI:** - Bạn muốn xử lý hoặc kiểm tra tính hợp lệ của đầu ra giữa các bước

> **EN:**
> - You need to maintain focus on specific aspects of a larger task

**VI:** - Bạn cần duy trì sự tập trung vào từng khía cạnh cụ thể của một tác vụ lớn hơn

> **EN:**
> While it might seem like extra work, chaining often produces more reliable results than trying to cram everything into a single, complex prompt. It's a pattern you'll find yourself reaching for regularly as you build more sophisticated Claude-powered applications.

**VI:** Dù thoạt nghe có vẻ tốn thêm công sức, chaining thường mang lại kết quả đáng tin cậy hơn so với việc cố nhồi nhét mọi thứ vào một prompt phức tạp duy nhất. Đây là mẫu thiết kế bạn sẽ thường xuyên sử dụng khi xây dựng các ứng dụng tinh vi hơn với Claude.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next workflow that we're going to take a look at is going to seem a little bit obvious and simple, but trust me, this actually ends up being one of the most useful workflows around, specifically in one particular situation that you're going to run into very often. So let's get to it. Let's change up our application a little bit once again. We'll imagine that we are building a social media marketing tool. Users will be asked to enter a topic for when their social media accounts, kind of what the focus of their account is. then the goal of our application is to generate and post some videos to their account. So here's how we might actually implement this. We don't really need a fancy agent with a ton of fancy tools to implement this. We can build out a workflow that will just go through a series of predefined steps one by one. So in step one, we might take whatever topic the user entered into that form and do a search for trending topics on Twitter. We could then take the list of topics and feed them all into Claude and ask Claude to select the most interesting topic.

**VI [00:00]:** Workflow tiếp theo mà chúng ta sẽ tìm hiểu thoạt nhìn có vẻ hơi hiển nhiên và đơn giản, nhưng tin tôi đi, nó thực sự là một trong những workflow hữu ích nhất, đặc biệt trong một tình huống cụ thể mà bạn sẽ gặp rất thường xuyên. Hãy bắt đầu nhé. Chúng ta sẽ thay đổi bối cảnh ứng dụng một chút. Hãy hình dung bạn đang xây dựng một công cụ tiếp thị mạng xã hội. Người dùng sẽ nhập một chủ đề cho tài khoản mạng xã hội của họ, đại loại là định hướng nội dung chính của tài khoản. Mục tiêu của ứng dụng là tạo và đăng một số video lên tài khoản đó. Vậy chúng ta có thể triển khai như thế nào? Bạn không thực sự cần một agent cầu kỳ với hàng tá tool phức tạp để làm việc này. Chúng ta có thể xây dựng một workflow đi tuần tự qua từng bước đã định sẵn. Ở bước một, bạn lấy chủ đề người dùng đã nhập vào biểu mẫu rồi tìm kiếm các chủ đề đang thịnh hành trên Twitter. Sau đó, bạn đưa danh sách các chủ đề đó cho Claude và yêu cầu Claude chọn ra chủ đề thú vị nhất.

> **EN [00:56]:** Then we could do a follow-up request to Claude asking to do some web research on the topic. Then once the research is complete, we could ask Claude to write a script for a short format video. Once we have the script, we could then use an AI avatar and some text-to-speech program to create an actual video and finally post that video off to social media. This is an example of a chaining workflow. In a chaining workflow, we take one large task, which was initially to generate some videos and post them to social media, and we break it up into a series of distinct steps. In our case, the subtasks were the individual calls that we sent off to Claude. We could have attempted to accomplish all three of these tasks inside of a single call off to Claude. So we could have just fed in a list of topics to Claude, asked it to select the most interesting topic, and research the topic, and write a script inside of a single prompt.

**VI [00:56]:** Tiếp theo, ta có thể gửi một yêu cầu nối tiếp cho Claude để nhờ tìm kiếm và nghiên cứu thông tin trên web về chủ đề đó. Khi đã nghiên cứu xong, ta lại yêu cầu Claude viết kịch bản cho một video dạng ngắn. Có kịch bản rồi, ta dùng avatar AI và một phần mềm chuyển văn bản thành giọng nói (text-to-speech) để tạo ra video hoàn chỉnh, và cuối cùng là đăng video đó lên mạng xã hội. Đây chính là một ví dụ về chaining workflow. Trong một chaining workflow, ta lấy một tác vụ lớn — ban đầu là tạo video và đăng lên mạng xã hội — rồi chia nhỏ thành một chuỗi các bước tách biệt. Trong trường hợp của chúng ta, các tác vụ con chính là từng lời gọi riêng lẻ gửi tới Claude. Đáng lẽ ra ta cũng có thể thử gộp cả ba nhiệm vụ này vào trong một lời gọi duy nhất tới Claude: đưa danh sách chủ đề vào, bảo Claude chọn chủ đề thú vị nhất, nghiên cứu về nó, rồi viết luôn kịch bản trong cùng một prompt.

> **EN [01:43]:** but by breaking this up into three separate calls, we allow Claude to focus on just one individual task at a time. Now, like I said, this probably seems like a kind of simple and obvious workflow, maybe not even worth discussing because it might be something you've already implemented in the past. But there's one very particular reason that I point out this workflow in particular because it actually ends up being on the most important workflow to understand to get quality outputs out of Claude consistently when using rather large prompts. So let me walk you through a little scenario. You might not have encountered this before, but I can almost guarantee that you will at some point in time. Let's imagine that you are making use of Claude to write an article on some given topic. You might initially just send in a very simple prompt to Claude and ask it to write an article, and then you might get back some results, and although it might be okay, there might be some aspects to it that you don't like.

**VI [01:43]:** nhưng bằng cách tách ra thành ba lần gọi riêng biệt, chúng ta cho phép Claude tập trung vào duy nhất một tác vụ tại một thời điểm. Như tôi đã nói, đây có lẽ trông giống một workflow khá đơn giản và hiển nhiên, thậm chí có thể bạn nghĩ chẳng cần phải bàn tới vì bạn từng triển khai rồi. Nhưng có một lý do rất đặc biệt khiến tôi nhấn mạnh workflow này: đây thực chất lại là workflow quan trọng bậc nhất cần nắm vững để nhận được đầu ra chất lượng một cách nhất quán từ Claude khi sử dụng các prompt khá dài. Hãy để tôi dẫn bạn qua một kịch bản nhỏ. Có thể bạn chưa từng gặp tình huống này trước đây, nhưng tôi gần như chắc chắn bạn sẽ gặp vào một lúc nào đó. Hãy tưởng tượng bạn đang dùng Claude để viết một bài viết về một chủ đề nhất định. Ban đầu, bạn có thể chỉ gửi một prompt rất đơn giản yêu cầu Claude viết bài, rồi nhận lại kết quả — dù nhìn chung tạm ổn, vẫn có một vài điểm bạn không hài lòng.

> **EN [02:34]:** So you might initially find that Claude might be mentioning the fact that it is an AI authoring the article, which you probably don't want. It might make excessive use of emojis, which you might not want. And it might use a little bit cliched language all over the place, which, again, you might not want. And so over time, as you start to develop this prompt, you might eventually set up a big long list of things that you tell Claude to just not do it all. But inevitably, Claude might eventually, no matter how many times you repeat these items, Claude might give you back a response that seems to somehow always use emojis, mention the fact that it has been written by an AI, and just generally have kind of a cringey, non-professional tone to it.

**VI [02:34]:** Chẳng hạn, ban đầu bạn có thể thấy Claude nhắc đến việc mình là AI viết bài — điều mà có lẽ bạn không muốn. Nó có thể dùng quá nhiều emoji, hoặc dùng ngôn ngữ hơi sáo rỗng khắp bài viết — những điều bạn cũng không hề mong muốn. Thế là theo thời gian, khi tinh chỉnh prompt này, bạn dần lập ra một danh sách dài dằng dặc những thứ dặn Claude tuyệt đối không được làm. Nhưng rồi gần như không thể tránh khỏi: bất kể bạn lặp lại những yêu cầu đó bao nhiêu lần, đến một lúc nào đó Claude vẫn trả về một câu trả lời kiểu gì cũng dính emoji, nhắc đến việc do AI viết, và nhìn chung có giọng văn hơi sượng sùng, thiếu chuyên nghiệp.

> **EN [03:12]:** And Claude might persist in writing an article like this, no matter how many times you repeat these constraints or things that Claude should not do. So to address this problem, you can use a very simple prompt-chaining workflow. Here's what you might do. You might feed in that initial long prompt that has all these constraints in it, and then just accept that you are going to get back some initial article that doesn't really fit the bill of what you're looking for. Claude might inevitably decide to violate some of the different constraints you laid out. To fix those issues, you could then make a follow-up request back to Claude, providing the article that Claude just wrote. And underneath the article, you could ask Claude to rewrite the article in some particular way. So you could say, find any location where the author identifies as an AI and remove that mention, find and remove all emojis, and then write the text in a way that a professional technical writer would do it. By using this chaining workflow and breaking the task up into multiple steps, you allow Claude to focus much more on each individual task presented to it. So even though it might not really satisfy all the requirements you put into the long prompt originally, The follow-up prompt allows Claude to focus

**VI [03:12]:** Và Claude có thể vẫn tiếp tục viết bài theo kiểu như vậy, bất kể bạn lặp lại các ràng buộc hay những điều không được làm bao nhiêu lần đi nữa. Để giải quyết vấn đề này, bạn có thể sử dụng một prompt-chaining workflow rất đơn giản. Bạn có thể làm như sau: gửi vào prompt dài ban đầu chứa toàn bộ các ràng buộc đó, và chấp nhận rằng bài viết đầu tiên nhận về sẽ chưa thực sự đúng ý bạn mong muốn. Claude gần như khó tránh khỏi việc vi phạm một vài ràng buộc bạn đã đề ra. Để khắc phục, bạn có thể gửi một yêu cầu tiếp nối tới Claude, đính kèm bài viết Claude vừa tạo. Ngay bên dưới bài viết đó, bạn yêu cầu Claude viết lại theo một số chỉ dẫn cụ thể — chẳng hạn: tìm bất kỳ chỗ nào tác giả tự nhận mình là AI và xóa bỏ, tìm và xóa toàn bộ emoji, rồi viết lại văn bản theo phong cách của một người viết tài liệu kỹ thuật chuyên nghiệp. Bằng cách dùng chaining workflow này và chia tác vụ thành nhiều bước, bạn giúp Claude tập trung hơn hẳn vào từng nhiệm vụ riêng lẻ được giao. Nhờ vậy, dù bản đầu tiên chưa đáp ứng hết mọi yêu cầu trong prompt dài ban đầu, prompt tiếp nối sẽ giúp Claude tập trung

> **EN [04:16]:** on just the restrictions that you really care about, and will hopefully rewrite the article in a style that you are really looking for. So once again, even though prompt chaining seems like something kind of obvious and simple, this does end up being something that you're going to use rather often, anytime that you have a task for Claude with many constraints, and Claude doesn't seem to be always following those constraints as much as you might expect.

**VI [04:16]:** vào đúng những giới hạn mà bạn thực sự quan tâm, và nhiều khả năng sẽ viết lại bài viết theo đúng phong cách bạn mong muốn. Một lần nữa, dù prompt chaining nghe có vẻ khá hiển nhiên và đơn giản, đây lại là kỹ thuật bạn sẽ sử dụng rất thường xuyên — bất cứ khi nào bạn giao cho Claude một tác vụ có nhiều ràng buộc mà Claude dường như không phải lúc nào cũng tuân thủ đầy đủ như bạn kỳ vọng.
