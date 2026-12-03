# 11.4 — Routing workflows
**Tiêu đề (VI):** Quy trình điều hướng
- **Khóa học:** Building with the Claude API · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287801
- **Bản tiếng Anh nguyên gốc:** [`04-routing-workflows.en.md`](./04-routing-workflows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Routing workflows solve a common problem in AI applications: different types of user requests need different handling approaches. Instead of using a one-size-fits-all prompt, you can categorize incoming requests and route them to specialized processing pipelines.

**VI:** Quy trình điều hướng (routing workflow) giải quyết một vấn đề phổ biến trong các ứng dụng AI: những loại yêu cầu khác nhau từ người dùng đòi hỏi cách xử lý khác nhau. Thay vì dùng một prompt chung cho mọi trường hợp, bạn có thể phân loại các yêu cầu đầu vào và điều hướng chúng đến những pipeline xử lý chuyên biệt.

## The Problem with Generic Prompts
## Vấn đề của các prompt chung chung

> **EN:**
> Consider a social media marketing tool that generates video scripts from user topics. A user might enter "programming" or "surfing" as their topic, but these should produce very different types of content:

**VI:** Hãy xét một công cụ tiếp thị mạng xã hội chuyên tạo kịch bản video từ chủ đề người dùng nhập vào. Người dùng có thể nhập "lập trình" hoặc "lướt sóng", nhưng hai chủ đề này cần tạo ra những kiểu nội dung rất khác nhau:

> **EN:**
> Programming topics call for educational content with clear explanations and definitions. Surfing topics work better with entertainment-focused scripts that emphasize excitement and visual appeal. A single generic prompt can't handle both effectively.

**VI:** Các chủ đề về lập trình đòi hỏi nội dung mang tính giáo dục với phần giải thích và định nghĩa rõ ràng. Ngược lại, chủ đề lướt sóng lại phù hợp hơn với kịch bản thiên về giải trí, nhấn mạnh sự hào hứng và tính hấp dẫn về mặt hình ảnh. Một prompt chung duy nhất không thể xử lý tốt cả hai trường hợp này.

## Setting Up Content Categories
## Thiết lập các danh mục nội dung

> **EN:**
> The first step is defining the different types of content your application might need to generate. You might categorize requests into genres like:

**VI:** Bước đầu tiên là xác định các loại nội dung khác nhau mà ứng dụng của bạn có thể cần tạo. Bạn có thể phân loại yêu cầu thành các thể loại như:

> **EN:**
> - Entertainment - High-energy, culturally relevant content with trendy language

**VI:** - Giải trí - Nội dung giàu năng lượng, bắt kịp văn hóa đại chúng với ngôn ngữ hợp xu hướng

> **EN:**
> - Educational - Clear, engaging explanations with relatable examples

**VI:** - Giáo dục - Giải thích rõ ràng, lôi cuốn kèm các ví dụ gần gũi

> **EN:**
> - Comedy - Sharp, unexpected content with clever observations and timing

**VI:** - Hài hước - Nội dung sắc sảo, bất ngờ với những góc nhìn tinh tế và nhịp điệu đúng lúc

> **EN:**
> - Personal vlog - Authentic, intimate content with conversational storytelling

**VI:** - Vlog cá nhân - Nội dung chân thực, gần gũi theo lối kể chuyện tự nhiên

> **EN:**
> - Reviews - Decisive, experience-based content highlighting strengths and weaknesses

**VI:** - Đánh giá (Review) - Nội dung dứt khoát, dựa trên trải nghiệm thực tế, làm nổi bật ưu và nhược điểm

> **EN:**
> - Storytelling - Immersive content using vivid details and emotional connection

**VI:** - Kể chuyện - Nội dung giàu sức cuốn hút, sử dụng chi tiết sống động và tạo kết nối cảm xúc

> **EN:**
> Each category gets its own specialized prompt template. For example, the educational prompt might ask Claude to "develop a clear, engaging script that transforms complex information into digestible insights using relatable examples and thought-provoking questions."

**VI:** Mỗi danh mục sẽ có một prompt mẫu chuyên biệt riêng. Chẳng hạn, prompt cho danh mục giáo dục có thể yêu cầu Claude "xây dựng một kịch bản rõ ràng, lôi cuốn, biến thông tin phức tạp thành những kiến thức dễ tiếp thu thông qua các ví dụ gần gũi và những câu hỏi gợi mở tư duy."

## How Routing Works in Practice
## Cách hoạt động của việc điều hướng trong thực tế

> **EN:**
> The routing process happens in two steps:

**VI:** Quá trình điều hướng diễn ra theo hai bước:

> **EN:**
> - Categorization - Send the user's topic to Claude with a request to categorize it into one of your predefined genres

**VI:** - Phân loại - Gửi chủ đề của người dùng đến Claude kèm yêu cầu phân loại nó vào một trong các thể loại bạn đã định nghĩa trước

> **EN:**
> - Specialized Processing - Use the category result to select the appropriate prompt template and generate content

**VI:** - Xử lý chuyên biệt - Dựa vào kết quả phân loại để chọn prompt mẫu phù hợp và tạo nội dung

> **EN:**
> For example, if a user enters "Python functions" as their topic, you'd first ask Claude to categorize it:

**VI:** Ví dụ, nếu người dùng nhập chủ đề "Python functions", trước tiên bạn sẽ yêu cầu Claude phân loại chủ đề này:

```
Categorize the topic of a video into one of the listed categories:
<topic>Python functions</topic>

<categories>
- Educational
- Entertainment
- Comedy
- Personal vlog
- Reviews
- Storytelling
</categories>
```

> **EN:**
> Claude responds with "Educational", so you then use the educational prompt template to generate the actual script content.

**VI:** Claude phản hồi với kết quả "Giáo dục" (Educational), nhờ đó bạn sẽ sử dụng prompt mẫu dành cho nội dung giáo dục để tạo ra kịch bản hoàn chỉnh.

## Routing Workflow Architecture
## Kiến trúc của quy trình điều hướng

> **EN:**
> A routing workflow follows this pattern:

**VI:** Một quy trình điều hướng tuân theo mô hình sau:

> **EN:**
> - User input goes to a router component first

**VI:** - Dữ liệu đầu vào của người dùng sẽ đi qua thành phần điều hướng (router) trước tiên

> **EN:**
> - The router categorizes the request using an initial Claude call

**VI:** - Router phân loại yêu cầu thông qua một lời gọi Claude ban đầu

> **EN:**
> - Based on the category, the input gets forwarded to one specific processing pipeline

**VI:** - Dựa trên kết quả phân loại, đầu vào được chuyển tiếp đến một pipeline xử lý cụ thể

> **EN:**
> - Each pipeline can have its own workflow, prompts, or tools optimized for that category

**VI:** - Mỗi pipeline có thể sở hữu quy trình, prompt hoặc bộ công cụ riêng được tối ưu hóa cho danh mục đó

> **EN:**
> The key insight is that user input only goes to one specialized pipeline, not all of them. This allows each pipeline to be highly optimized for its specific use case.

**VI:** Điểm mấu chốt là đầu vào của người dùng chỉ đi vào một pipeline chuyên biệt duy nhất chứ không đi qua tất cả các pipeline. Điều này cho phép mỗi pipeline được tối ưu hóa chuyên sâu cho đúng trường hợp sử dụng của nó.

## When to Use Routing
## Khi nào nên sử dụng điều hướng

> **EN:**
> Routing workflows work well when:

**VI:** Quy trình điều hướng phát huy hiệu quả tốt khi:

> **EN:**
> - Your application handles diverse types of requests that need different approaches

**VI:** - Ứng dụng của bạn xử lý nhiều loại yêu cầu đa dạng đòi hỏi các cách tiếp cận khác nhau

> **EN:**
> - You can clearly define categories that cover your use cases

**VI:** - Bạn có thể xác định rõ ràng các danh mục bao quát được các trường hợp sử dụng của mình

> **EN:**
> - The categorization step can be handled reliably by Claude

**VI:** - Bước phân loại có thể được Claude thực hiện một cách đáng tin cậy

> **EN:**
> - The performance benefit of specialized processing outweighs the overhead of the routing step

**VI:** - Lợi ích về hiệu quả xử lý chuyên biệt vượt trội hơn chi phí phát sinh của bước điều hướng

> **EN:**
> This pattern is especially valuable for customer service bots, content generation tools, and any application where the "right" response depends heavily on understanding the type of request being made.

**VI:** Mô hình này đặc biệt hữu ích cho các bot chăm sóc khách hàng, công cụ tạo nội dung và bất kỳ ứng dụng nào mà câu trả lời "đúng đắn" phụ thuộc lớn vào việc hiểu rõ loại yêu cầu đang được gửi đến.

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
