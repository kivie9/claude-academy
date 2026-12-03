# 5.4 — Structure with XML tags
**Tiêu đề (VI):** Tạo cấu trúc bằng thẻ XML
- **Khóa học:** Building with the Claude API · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287741
- **Bản tiếng Anh nguyên gốc:** [`04-structure-with-xml-tags.en.md`](./04-structure-with-xml-tags.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you're building prompts that include a lot of content, Claude can sometimes struggle to understand which pieces of text belong together or what different sections are supposed to represent. XML tags provide a simple way to add structure and clarity to your prompts, especially when you're interpolating large amounts of data.

**VI:** Khi xây dựng các prompt chứa nhiều nội dung, đôi lúc Claude sẽ gặp khó khăn trong việc xác định những đoạn văn bản nào thuộc cùng một nhóm hoặc từng phần đại diện cho điều gì. Thẻ XML cung cấp một cách đơn giản để bổ sung cấu trúc và sự rõ ràng cho prompt của bạn, đặc biệt là khi bạn chèn lượng lớn dữ liệu vào prompt.

## Why Structure Matters
## Tại sao cấu trúc lại quan trọng

> **EN:**
> Consider a prompt where you need to analyze 20 pages of sales records. Without clear boundaries, Claude might have trouble distinguishing between your instructions and the actual data you want analyzed.

**VI:** Hãy xét một prompt trong đó bạn cần phân tích 20 trang hồ sơ bán hàng. Nếu không có ranh giới rõ ràng, Claude có thể gặp khó khăn khi phân biệt giữa chỉ dẫn của bạn và dữ liệu thực tế cần phân tích.

> **EN:**
> The example above shows how unclear boundaries can make it difficult for Claude to parse your intent. By wrapping the sales records in XML tags like `<sales_records>` and `</sales_records>`, you create clear delimiters that help Claude understand the structure of your prompt.

**VI:** Ví dụ trên cho thấy ranh giới không rõ ràng có thể khiến Claude khó nắm bắt ý định của bạn như thế nào. Bằng cách bọc các hồ sơ bán hàng trong thẻ XML như `<sales_records>` và `</sales_records>`, bạn tạo ra các dấu phân cách rõ ràng giúp Claude hiểu được cấu trúc của prompt.

## Practical Example: Code and Documentation
## Ví dụ thực tế: Mã nguồn và Tài liệu

> **EN:**
> Here's a more dramatic example of why XML tags matter. If you ask Claude to debug code using provided documentation, mixing everything together creates confusion:

**VI:** Dưới đây là một ví dụ rõ rệt hơn cho thấy lý do thẻ XML lại quan trọng. Nếu bạn yêu cầu Claude gỡ lỗi (debug) mã nguồn dựa trên tài liệu được cung cấp, việc trộn lẫn mọi thứ với nhau sẽ gây nhầm lẫn:

> **EN:**
> The "Not Great" version makes it nearly impossible to tell what's code versus documentation. The "Better" version uses `<my_code>` and `<docs>` tags to create clear boundaries.

**VI:** Phiên bản "Chưa tốt" gần như khiến không thể phân biệt đâu là mã nguồn và đâu là tài liệu. Phiên bản "Tốt hơn" sử dụng thẻ `<my_code>` và `<docs>` để tạo ra ranh giới rõ ràng.

## Custom Tag Names
## Tên thẻ tùy chỉnh

> **EN:**
> You don't need to use official XML tags. Create descriptive names that make sense for your content:

**VI:** Bạn không cần dùng các thẻ XML chính thức. Hãy tạo những cái tên mang tính mô tả và phù hợp với nội dung của bạn:

> **EN:**
> - `<sales_records>` is better than `<data>`

**VI:** - `<sales_records>` tốt hơn `<data>`

> **EN:**
> - `<athlete_information>` clearly identifies user details

**VI:** - `<athlete_information>` xác định rõ thông tin chi tiết của người dùng

> **EN:**
> - `<my_code>` and `<docs>` separate different types of content

**VI:** - `<my_code>` và `<docs>` tách biệt các loại nội dung khác nhau

> **EN:**
> The more specific and descriptive your tag names, the better Claude can understand the purpose of each section.

**VI:** Tên thẻ càng cụ thể và giàu tính mô tả, Claude càng hiểu rõ mục đích của từng phần.

## When to Use XML Tags
## Khi nào nên dùng thẻ XML

> **EN:**
> XML tags are most useful when:

**VI:** Thẻ XML hữu ích nhất khi:

> **EN:**
> - Including large amounts of context or data

**VI:** - Đưa vào lượng lớn ngữ cảnh hoặc dữ liệu

> **EN:**
> - Mixing different types of content (code, documentation, data)

**VI:** - Kết hợp nhiều loại nội dung khác nhau (mã nguồn, tài liệu, dữ liệu)

> **EN:**
> - You want to be extra clear about content boundaries

**VI:** - Bạn muốn phân định thật rõ ràng ranh giới giữa các phần nội dung

> **EN:**
> - Working with complex prompts that interpolate multiple variables

**VI:** - Làm việc với các prompt phức tạp có chèn nhiều biến

> **EN:**
> Even for shorter content, XML tags can help serve as delimiters that make your prompt structure more obvious to Claude.

**VI:** Ngay cả với nội dung ngắn hơn, thẻ XML vẫn có thể đóng vai trò như dấu phân cách giúp cấu trúc prompt trở nên trực quan hơn đối với Claude.

## Real-World Application
## Ứng dụng thực tế

> **EN:**
> In practice, you might structure a prompt like this:

**VI:** Trong thực tế, bạn có thể cấu trúc một prompt như sau:

```
<athlete_information>
- Height: 6'2"
- Weight: 180 lbs
- Goal: Build muscle
- Dietary restrictions: Vegetarian
</athlete_information>

Generate a meal plan based on the athlete information above.
```

> **EN:**
> This makes it crystal clear that the height, weight, goal, and restrictions are all related athlete data that should be considered together when generating the meal plan.

**VI:** Cách này thể hiện rõ ràng rằng chiều cao, cân nặng, mục tiêu và các chế độ hạn chế đều là dữ liệu liên quan đến vận động viên cần được xem xét cùng nhau khi tạo thực đơn.

> **EN:**
> While you might not see dramatic improvements with simple prompts, XML tags become increasingly valuable as your prompts grow more complex and include larger amounts of varied content.

**VI:** Dù bạn có thể không thấy sự cải thiện vượt bậc với các prompt đơn giản, thẻ XML sẽ ngày càng phát huy giá trị khi prompt của bạn trở nên phức tạp hơn và chứa nhiều loại nội dung đa dạng với khối lượng lớn hơn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next topic we are going to examine is the idea of providing structure in your prompt by using XML tags. Now, let me give you a little bit of backstory on this. Very often, whenever we write out a prompt, we're going to interpolate some amount of content into it. And we've been doing that already. Inside of our example, we have been interpolating some heights, weight, goal, and restrictions. Now each of these values are rather small, but it's entirely possible that we might eventually write a prompt where we need to put in a lot of content into a prompt. For example, examine the prompt on the right-hand side. We might decide to paste in 20 pages of sales records and try to get Claude to analyze them in some way. Whenever we dump a lot of content into a prompt, it can be a little bit challenging for Claude to figure out exactly what text really means what or how text is actually grouped together. One way that we can make the structure of our prompt a little bit more obvious is by wrapping different pieces of content in XML tags. So for example, I might provide a little bit more structure to this prompt on the right by wrapping the sales records right here with an XML tag of sales records. Like

**VI [00:00]:** Chủ đề tiếp theo chúng ta sẽ tìm hiểu là việc tạo cấu trúc trong prompt bằng cách sử dụng thẻ XML. Trước tiên, hãy để tôi chia sẻ một chút bối cảnh về vấn đề này. Rất thường xuyên, mỗi khi viết một prompt, chúng ta sẽ chèn thêm một lượng nội dung nhất định vào đó. Và thực tế là chúng ta đã làm điều đó rồi. Trong ví dụ của mình, chúng ta đã chèn các thông số như chiều cao, cân nặng, mục tiêu và các chế độ hạn chế. Hiện tại từng giá trị này khá ngắn, nhưng hoàn toàn có khả năng sau này chúng ta sẽ viết một prompt cần đưa vào rất nhiều nội dung. Chẳng hạn, hãy xem prompt ở phía bên phải. Chúng ta có thể dán vào 20 trang hồ sơ bán hàng và yêu cầu Claude phân tích chúng theo một cách nào đó. Mỗi khi chúng ta đổ một lượng lớn nội dung vào prompt, Claude có thể gặp đôi chút khó khăn trong việc xác định chính xác đoạn văn bản nào mang ý nghĩa gì hoặc các đoạn văn bản được nhóm lại với nhau ra sao. Một cách giúp cấu trúc prompt trở nên rõ ràng hơn là bọc từng phần nội dung bằng các thẻ XML. Ví dụ, tôi có thể bổ sung thêm cấu trúc cho prompt bên phải bằng cách bọc các hồ sơ bán hàng ngay tại đây bằng thẻ XML có tên sales records. Như

> **EN [01:06]:** so. Now, there is no official XML tag called specifically sales records. This is a name of a tag that I just made up that will probably give Claude a little bit of insight into the nature of the content that exists inside these tags. I could have just as well called this records, or perhaps even data. But of course, being a little bit more specific here is definitely better. So providing a tag of something like sales records would probably get us the best output. Now I want to make sure it's really clear why XML tags like this are necessary. So let me show you a little exaggerated example. In the prompt on the left hand side, I have a leading line of debug my code below using the provided documentation. So this kind of implies two things. It implies that underneath this header statement right here, I have some amount of code that was written by me, that is buggy, and some amount of documentation as well. And if you just look at the code that's listed out here, it's absolutely not very clear what content is the code and what content is the actual documentation. One way that

**VI [01:06]:** thế này. Thực ra không có thẻ XML chính thức nào tên là sales records cả. Đây là tên thẻ do tôi tự đặt nhằm giúp Claude phần nào hiểu được bản chất của nội dung nằm bên trong cặp thẻ này. Tôi hoàn toàn có thể đặt tên là records, hoặc thậm chí là data. Nhưng tất nhiên, cụ thể hơn một chút ở đây chắc chắn sẽ tốt hơn. Vì vậy, việc dùng một thẻ như sales records có lẽ sẽ mang lại kết quả đầu ra tốt nhất. Bây giờ, tôi muốn làm thật rõ lý do tại sao những thẻ XML như vậy lại cần thiết. Hãy để tôi cho bạn xem một ví dụ hơi phóng đại một chút. Trong prompt ở phía bên trái, tôi có dòng mở đầu yêu cầu gỡ lỗi đoạn code bên dưới bằng tài liệu được cung cấp. Điều này ngụ ý hai thứ: bên dưới câu dẫn này là một đoạn code do tôi viết đang bị lỗi, cùng với một phần tài liệu đi kèm. Và nếu chỉ nhìn vào phần nội dung được liệt kê ở đây, hoàn toàn không rõ đâu là code và đâu là tài liệu thực sự. Một cách mà

> **EN [02:08]:** we could clarify this to Claude would be to wrap each chunk of code with appropriate XML tags. For example, on the right-hand side, I might wrap my code with some XML tags that simply say my code being very direct and obvious, and then the code that represents some amount of documentation in a docstag, again, being very clear and obvious. Now it is much easier for Claude to understand what code it is trying to debug and which code provides some source of documentation. Let's take this idea of providing structure via XML tags and try to use it to improve our prompt that we are working on back inside of our notebook. Now, unfortunately in this particular scenario, we don't really have a big blob of content that we really need to delineate in any way.

**VI [02:08]:** chúng ta có thể làm rõ điều này cho Claude là bọc từng đoạn bằng các thẻ XML phù hợp. Ví dụ, ở phía bên phải, tôi có thể bọc đoạn code của mình bằng thẻ XML ghi là my code — rất trực diện và dễ hiểu — rồi bọc phần nội dung đại diện cho tài liệu trong thẻ docs, một lần nữa rất rõ ràng và hiển nhiên. Giờ đây, Claude sẽ dễ dàng hiểu hơn nhiều đâu là đoạn code cần gỡ lỗi và đâu là phần đóng vai trò tài liệu tham khảo. Hãy áp dụng ý tưởng tạo cấu trúc qua thẻ XML này để thử cải thiện prompt mà chúng ta đang làm việc trong notebook. Tuy nhiên, trong tình huống cụ thể này, chúng ta lại không có một khối nội dung lớn nào thực sự cần phải phân tách rạch ròi.

> **EN [02:51]:** All of our interpolated content like the height, weight, goal, and restrictions are sufficiently short that Claude is probably not going to be confused by them in any way. Regardless, we can still use some XML tags to make it really clear that this is some kind of external input or maybe some information about the athlete that should be considered when generating the meal plan. So we might decide to wrap this entire block right here with some XML tags that just make it really clear that this is information about the athlete. So I might put in tags like athlete information. and then a closing tag on the other side. Now let's try to measure and see whether or not this has any kind of impact on the quality of output. So I'm going to rerun the cell, I'll go down to my eval cell and run this one. And then you might recall that before adding in those XML tags, I had a score of 7.3.

**VI [02:51]:** Tất cả nội dung được chèn vào như chiều cao, cân nặng, mục tiêu và các chế độ hạn chế đều đủ ngắn để Claude khó có thể bị nhầm lẫn theo bất kỳ cách nào. Dù vậy, chúng ta vẫn có thể dùng thẻ XML để thể hiện thật rõ đây là dữ liệu đầu vào bên ngoài hoặc là thông tin về vận động viên cần được xem xét khi tạo thực đơn. Vì thế, chúng ta có thể bọc toàn bộ khối này bằng các thẻ XML nhằm làm rõ rằng đây là thông tin về vận động viên. Tôi có thể đặt thẻ mở là athlete information, rồi đặt thẻ đóng ở phía còn lại. Bây giờ hãy thử đo lường xem điều này có tác động gì đến chất lượng đầu ra hay không. Tôi sẽ chạy lại cell này, xuống phần eval cell và chạy nó. Bạn có thể nhớ rằng trước khi thêm các thẻ XML đó, tôi đạt điểm số là 7.3.

> **EN [03:40]:** So let's see if we go up or down. And I end up going up quite a bit. Now, you probably not going to see an improvement quite this large. As a reminder, I'm using a little bit more simple and basic model just so I get some exaggerated returns in these improvements to the prompt. So if you do not see quite a big a jump in quality, that is totally fine.

**VI [03:40]:** Hãy cùng xem điểm số tăng lên hay giảm xuống nhé. Và kết quả là điểm đã tăng lên khá nhiều. Tất nhiên, bạn có thể sẽ không thấy mức cải thiện lớn đến vậy. Xin nhắc lại là tôi đang dùng một model đơn giản và cơ bản hơn một chút để tạo ra mức chênh lệch rõ rệt hơn khi cải tiến prompt. Vì vậy, nếu bạn không thấy chất lượng nhảy vọt lớn như thế thì cũng hoàn toàn bình thường.
