# 11.4 — Routing workflows
**Tiêu đề (VI):** Quy trình điều hướng
- **Khóa học:** Claude on Google Cloud · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289242
- **Bản tiếng Anh nguyên gốc:** [`04-routing-workflows.en.md`](./04-routing-workflows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI applications, you'll often need different approaches for different types of user requests. A routing workflow solves this by categorizing user input first, then directing it to specialized processing pipelines.

**VI:** Khi xây dựng các ứng dụng AI, bạn thường sẽ cần những cách tiếp cận khác nhau cho từng loại yêu cầu từ người dùng. Một routing workflow (luồng điều hướng) giải quyết bài toán này bằng cách phân loại đầu vào của người dùng trước, sau đó chuyển hướng nó đến các pipeline xử lý chuyên biệt.

## The Problem with One-Size-Fits-All Prompts
## Hạn chế của Prompt dùng chung cho mọi trường hợp

> **EN:**
> Consider a social media marketing tool that generates video scripts from user topics. If someone enters "programming" versus "surfing", you'd want very different outputs:

**VI:** Hãy xem xét một công cụ tiếp thị mạng xã hội dùng để tạo kịch bản video từ chủ đề người dùng nhập vào. Nếu ai đó nhập "lập trình" so với "lướt sóng", bạn sẽ muốn những kết quả đầu ra rất khác nhau:

> **EN:**
> - Programming topic - Educational script with clear definitions, examples, and structured explanations

**VI:** - Chủ đề lập trình - Kịch bản mang tính giáo dục với các định nghĩa rõ ràng, ví dụ minh họa và phần giải thích có cấu trúc

> **EN:**
> - Surfing topic - Entertainment-focused script with engaging hooks and trendy language, not technical definitions

**VI:** - Chủ đề lướt sóng - Kịch bản thiên về giải trí với các câu mở đầu (hook) thu hút và ngôn ngữ bắt trend, không phải những định nghĩa kỹ thuật

> **EN:**
> Using the same generic prompt for both topics would produce mediocre results that don't match the content's natural style.

**VI:** Việc dùng cùng một prompt chung chung cho cả hai chủ đề sẽ tạo ra kết quả tầm trung, không phù hợp với phong cách tự nhiên của từng loại nội dung.

## Setting Up Content Categories
## Thiết lập các danh mục nội dung

> **EN:**
> Start by defining the different types of content your application might need to handle. For video scripts, you might use categories like:

**VI:** Hãy bắt đầu bằng việc xác định các loại nội dung khác nhau mà ứng dụng của bạn có thể cần xử lý. Đối với kịch bản video, bạn có thể sử dụng các danh mục như:

> **EN:**
> - Entertainment

**VI:** - Giải trí

> **EN:**
> - Educational

**VI:** - Giáo dục

> **EN:**
> - Comedy

**VI:** - Hài kịch

> **EN:**
> - Personal vlog

**VI:** - Vlog cá nhân

> **EN:**
> - Reviews

**VI:** - Đánh giá

> **EN:**
> - Storytelling

**VI:** - Kể chuyện

## Creating Specialized Prompts
## Tạo các Prompt chuyên biệt

> **EN:**
> For each category, write a specific prompt that captures the right tone and approach. Here's what the educational prompt might look like:

**VI:** Với mỗi danh mục, hãy viết một prompt riêng biệt thể hiện đúng giọng điệu và cách tiếp cận phù hợp. Dưới đây là ví dụ về prompt cho danh mục giáo dục:

> **EN:**
> `Develop a clear, engaging script about [TOPIC] that transforms complex information into digestible insights using relatable examples and thought-provoking questions.`

**VI:** `Phát triển một kịch bản rõ ràng, thu hút về [TOPIC] giúp chuyển hóa thông tin phức tạp thành những kiến thức dễ tiếp thu bằng cách sử dụng các ví dụ gần gũi và câu hỏi gợi mở tư duy.`

> **EN:**
> Compare that to an entertainment prompt:

**VI:** Hãy so sánh với một prompt dành cho giải trí:

> **EN:**
> `Write a high-energy, culturally-relevant script about [TOPIC] using trendy language and engaging hooks that balance entertainment value with insider insights.`

**VI:** `Viết một kịch bản giàu năng lượng, hợp thị hiếu văn hóa về [TOPIC], sử dụng ngôn ngữ bắt trend và các câu mở đầu (hook) thu hút để cân bằng giữa giá trị giải trí và góc nhìn chuyên sâu.`

## The Two-Step Process
## Quy trình hai bước

> **EN:**
> A routing workflow uses two separate calls to Claude:

**VI:** Một routing workflow sử dụng hai lần gọi riêng biệt tới Claude:

### Step 1: Categorization
### Bước 1: Phân loại

> **EN:**
> Send the user's topic to Claude with a categorization prompt asking it to classify the content type.

**VI:** Gửi chủ đề của người dùng tới Claude kèm theo một prompt phân loại để yêu cầu Claude xác định loại nội dung.

> **EN:**
> For example, "Python functions" would likely be categorized as "Educational".

**VI:** Ví dụ, "Python functions" nhiều khả năng sẽ được phân loại là "Giáo dục".

### Step 2: Specialized Processing
### Bước 2: Xử lý chuyên biệt

> **EN:**
> Based on Claude's categorization, use the appropriate specialized prompt to generate the actual content.

**VI:** Dựa trên kết quả phân loại của Claude, sử dụng prompt chuyên biệt tương ứng để tạo ra nội dung thực tế.

## Routing Workflow Architecture
## Kiến trúc của quy trình điều hướng

> **EN:**
> The general pattern looks like this:

**VI:** Mô hình tổng quát sẽ diễn ra như sau:

> **EN:**
> - User provides input

**VI:** - Người dùng cung cấp đầu vào

> **EN:**
> - Router (usually Claude) categorizes the request

**VI:** - Bộ điều hướng (thường là Claude) phân loại yêu cầu

> **EN:**
> - Input gets forwarded to exactly one specialized pipeline

**VI:** - Đầu vào được chuyển tiếp đến duy nhất một pipeline chuyên biệt

> **EN:**
> - Each pipeline has its own workflow, prompts, or tools

**VI:** - Mỗi pipeline có luồng xử lý, prompt hoặc công cụ riêng

## Key Benefits
## Những lợi ích chính

> **EN:**
> - Better output quality - Each category gets prompts designed for that specific use case

**VI:** - Chất lượng đầu ra tốt hơn - Mỗi danh mục đều có các prompt được thiết kế riêng cho từng trường hợp sử dụng cụ thể

> **EN:**
> - Specialized tools - Different categories can use different APIs, databases, or processing steps

**VI:** - Công cụ chuyên biệt - Các danh mục khác nhau có thể sử dụng các API, cơ sở dữ liệu hoặc bước xử lý khác nhau

> **EN:**
> - Scalable design - Easy to add new categories without affecting existing ones

**VI:** - Thiết kế dễ mở rộng - Dễ dàng thêm các danh mục mới mà không ảnh hưởng đến những danh mục hiện có

> **EN:**
> - Cost efficiency - Only run the processing that's actually needed

**VI:** - Tối ưu chi phí - Chỉ chạy quy trình xử lý thực sự cần thiết

## When to Use Routing
## Khi nào nên sử dụng điều hướng

> **EN:**
> Routing workflows work best when:

**VI:** Routing workflow phát huy hiệu quả tốt nhất khi:

> **EN:**
> - Your application handles distinctly different types of requests

**VI:** - Ứng dụng của bạn xử lý nhiều loại yêu cầu khác biệt rõ rệt

> **EN:**
> - Different request types need different processing approaches

**VI:** - Các loại yêu cầu khác nhau đòi hỏi những cách tiếp cận xử lý khác nhau

> **EN:**
> - You want to optimize for quality over simplicity

**VI:** - Bạn muốn ưu tiên tối ưu chất lượng hơn là sự đơn giản

> **EN:**
> - You can clearly define 3-10 meaningful categories

**VI:** - Bạn có thể xác định rõ ràng từ 3-10 danh mục có ý nghĩa

> **EN:**
> The upfront complexity of building multiple specialized pipelines pays off with significantly better results than trying to handle everything with a single generic approach.

**VI:** Độ phức tạp ban đầu khi xây dựng nhiều pipeline chuyên biệt sẽ được đền đáp xứng đáng bằng kết quả vượt trội hơn hẳn so với việc cố gắng xử lý mọi thứ bằng một cách tiếp cận chung duy nhất.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Our next workflow is going to show us one way of improving this social media marketing tool. So once again, we'll imagine that a user is going to enter in a topic, we're then going to produce some videos somehow, and post them to a user's social media account. Now, there's something I really want you to think about about the script generation process. In other words, the actual tone and language used in these different videos. Given two different topics, such as programming on the left hand side, and maybe surfing on the right hand side, we would really expect to get video scripts that are very, very different in nature. So on the left hand side with programming, we would want to get a lot of information, carefully explain definitions, and probably just overall a video that is meant to be educational in nature. And if user entered in surfing as a topic, we would probably want to get back a very different video script. Probably something that is much less educational in nature and doesn't have a long definition on what surfing is or anything like that. So let me show you a workflow that we could use to make sure that a given topic will result in a video script that fits the nature of that topic really well. First, we would sit down and think about all the different possible genres of

**VI [00:00]:** Quy trình tiếp theo sẽ cho chúng ta thấy một cách để cải thiện công cụ tiếp thị mạng xã hội này. Một lần nữa, hãy hình dung người dùng sẽ nhập vào một chủ đề, sau đó chúng ta sẽ tạo ra các video bằng cách nào đó rồi đăng chúng lên tài khoản mạng xã hội của họ. Giờ thì có một điều tôi rất muốn bạn suy nghĩ kỹ về quá trình tạo kịch bản — nói cách khác là giọng điệu và ngôn ngữ thực tế được dùng trong những video khác nhau này. Với hai chủ đề khác nhau, chẳng hạn như lập trình ở bên trái và lướt sóng ở bên phải, chúng ta thực sự kỳ vọng nhận được các kịch bản video có bản chất rất khác nhau. Với chủ đề lập trình ở bên trái, ta sẽ muốn có nhiều thông tin, giải thích cẩn thận các định nghĩa, và nhìn chung là một video mang tính giáo dục. Còn nếu người dùng nhập chủ đề là lướt sóng, ta hẳn sẽ muốn nhận lại một kịch bản video hoàn toàn khác — ít mang tính giáo dục hơn và không có những định nghĩa dài dòng kiểu lướt sóng là gì. Vì vậy, hãy để tôi chỉ cho bạn một quy trình giúp đảm bảo rằng với bất kỳ chủ đề nào được đưa vào, kết quả nhận lại sẽ là một kịch bản video thực sự phù hợp với bản chất của chủ đề đó. Trước hết, chúng ta sẽ ngồi lại và nghĩ về tất cả các thể loại khác nhau của

> **EN [01:04]:** videos that users might ask us to create. So we might decide that the topics that users are going to give to us are going to fit into one of six different genres. Entertainment, educational, comedy, and so on. So in our example back over here, programming might be educational and surfing might be entertainment. Then for each of these different genres, we might write out a script generation prompt. So if someone asks for a topic that we categorize as being educational in nature, we would ask Claude to write a script using this prompt right here. And the prompt is asking Claude to make a clear, engaging script that has some interesting examples and interesting questions and so on. If the user gives us a topic of surfing, we might categorize that as being entertainment. So then we would take this prompt right here, put in the topic as surfing and feed the whole prompt into Claude and ask Claude to write a script about surfing that maybe has some trendy language and engaging hooks and so on. So let me show you what this entire flow would look like in practice.

**VI [01:04]:** những video mà người dùng có thể yêu cầu chúng ta tạo. Vì vậy, ta có thể quyết định rằng các chủ đề người dùng đưa vào sẽ thuộc một trong sáu thể loại khác nhau: giải trí, giáo dục, hài hước, v.v. Trong ví dụ vừa rồi, lập trình có thể thuộc thể loại giáo dục còn lướt sóng thuộc thể loại giải trí. Sau đó, với từng thể loại này, ta sẽ viết sẵn một prompt tạo kịch bản. Nếu có ai yêu cầu một chủ đề mà ta phân loại là mang tính giáo dục, ta sẽ yêu cầu Claude viết kịch bản bằng prompt này. Prompt này yêu cầu Claude tạo ra một kịch bản rõ ràng, lôi cuốn với các ví dụ thú vị, những câu hỏi hấp dẫn, v.v. Còn nếu người dùng đưa ra chủ đề lướt sóng, ta có thể phân loại nó là giải trí. Khi đó, ta lấy prompt tương ứng ở đây, điền chủ đề là lướt sóng rồi đưa toàn bộ prompt vào Claude, yêu cầu Claude viết kịch bản về lướt sóng với ngôn ngữ hợp xu hướng và những đoạn mở đầu thu hút, v.v. Giờ hãy cùng xem toàn bộ luồng xử lý này diễn ra như thế nào trong thực tế.

> **EN [02:01]:** We would initially send a request off to Claude that contained just the topic the user had entered, maybe something like Python functions, and ask Claude to categorize this topic into one of our different categories that we just came up with. In this scenario, Python functions might be most closely related to the category of educational. So then we would take this response from Claude and then make a follow up request asking Claude to write a script that has some clear, engaging information about Python functions that has thought provoking examples. And then presumably we would get back some script with those different qualities and a tone appropriate for an educational video. This is an example of a routing workflow. In a routing workflow, we are going to take the user's original input and feed it into a routing step. This routing step will probably be a call to Claude itself, asking Claude to categorize the user input or task in some way. Then, depending upon Claude's answer, we're going to forward the user's input onto some very particular follow up processing pipeline. So maybe this one right here, or this one right here, or this one right here, and so on. But probably only one of these different three.

**VI [02:01]:** Ban đầu, chúng ta sẽ gửi một yêu cầu tới Claude chỉ chứa chủ đề mà người dùng đã nhập — chẳng hạn như Python functions — và yêu cầu Claude phân loại chủ đề này vào một trong các danh mục ta vừa đặt ra. Trong tình huống này, Python functions có thể gần nhất với danh mục giáo dục. Sau đó, ta lấy phản hồi này từ Claude rồi gửi tiếp một yêu cầu kế tiếp, bảo Claude viết kịch bản chứa thông tin rõ ràng, lôi cuốn về Python functions kèm theo các ví dụ gợi mở tư duy. Và kết quả ta nhận về sẽ là một kịch bản có đầy đủ những yếu tố đó cùng giọng điệu phù hợp cho một video giáo dục. Đây chính là ví dụ về một quy trình điều hướng (routing workflow). Trong quy trình điều hướng, ta lấy dữ liệu đầu vào ban đầu của người dùng và đưa qua một bước điều hướng. Bước điều hướng này thường là một lời gọi tới chính Claude, yêu cầu Claude phân loại đầu vào hoặc tác vụ của người dùng theo một cách nào đó. Tiếp theo, tùy vào câu trả lời của Claude, ta sẽ chuyển tiếp đầu vào của người dùng tới một pipeline xử lý tiếp theo thật cụ thể — có thể là pipeline này, pipeline kia, hoặc pipeline khác nữa, nhưng thường chỉ chọn một trong số đó.

> **EN [03:05]:** Each of these different routing options might have a different workflow implemented inside of it or a customized prompt or a customized set of tools that are specialized for handling the exact task that the user is asking for.

**VI [03:05]:** Mỗi lựa chọn điều hướng khác nhau này có thể được triển khai với một quy trình riêng bên trong, một prompt tùy chỉnh, hoặc một bộ công cụ riêng được thiết kế chuyên biệt để xử lý chính xác tác vụ mà người dùng đang yêu cầu.
