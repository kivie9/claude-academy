# 5.4 — Structure with XML tags
**Tiêu đề (VI):** Tạo cấu trúc bằng thẻ XML
- **Khóa học:** Claude on Google Cloud · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289171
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
> The example above shows how unclear boundaries can make it difficult for Claude to parse your intent. By wrapping different content sections in XML tags, you create clear delimiters that help Claude understand the structure of your prompt.

**VI:** Ví dụ trên cho thấy ranh giới không rõ ràng có thể khiến Claude gặp khó khăn khi phân tích ý định của bạn. Bằng cách bọc các phần nội dung khác nhau trong thẻ XML, bạn tạo ra các dấu phân tách rõ ràng giúp Claude hiểu được cấu trúc prompt của bạn.

## Using XML Tags for Clarity
## Sử dụng thẻ XML để tăng tính rõ ràng

> **EN:**
> XML tags act as containers that separate distinct portions of your prompt. You can create custom tag names that describe the content they contain:

**VI:** Thẻ XML đóng vai trò như các vùng chứa giúp tách biệt từng phần riêng rẽ trong prompt của bạn. Bạn có thể tạo tên thẻ tùy chỉnh mô tả đúng nội dung bên trong:

> **EN:**
> In this case, wrapping the sales data in `<sales_records>` tags makes it immediately clear what that content represents. The tag name itself provides context about the data type.

**VI:** Trong trường hợp này, việc bọc dữ liệu bán hàng trong thẻ `<sales_records>` giúp làm rõ ngay lập tức nội dung đó đại diện cho gì. Bản thân tên thẻ cũng cung cấp ngữ cảnh về loại dữ liệu.

## A Practical Example
## Một ví dụ thực tế

> **EN:**
> Here's a more dramatic example that shows why structure matters. On the left, you have a debugging request with mixed code and documentation:

**VI:** Dưới đây là một ví dụ rõ nét hơn cho thấy vì sao cấu trúc lại quan trọng. Ở bên trái, bạn có một yêu cầu gỡ lỗi bị trộn lẫn giữa code và tài liệu:

> **EN:**
> Without clear boundaries, Claude has to guess which parts are the buggy code and which parts are documentation. The improved version on the right uses XML tags to separate these concerns:

**VI:** Nếu không có ranh giới rõ ràng, Claude phải tự đoán đâu là đoạn code bị lỗi và đâu là tài liệu. Phiên bản cải tiến ở bên phải sử dụng thẻ XML để tách biệt các thành phần này:

```
<my_code>
from datavortex import Pipeline, DataSource

def process_data(input_file, output_file):
    pipeline = Pipeline()
    source = DataSource.from_csv(input_file)
</my_code>

<docs>
# Creating a data source from data vortex
csv_source = DataSource.from_csv("data.csv")
</docs>
```

> **EN:**
> Now Claude can easily identify what needs debugging versus what serves as reference material.

**VI:** Giờ đây, Claude có thể dễ dàng nhận biết phần nào cần gỡ lỗi và phần nào đóng vai trò là tài liệu tham khảo.

## Applying Structure to Your Prompts
## Áp dụng cấu trúc vào prompt của bạn

> **EN:**
> Even when your interpolated content isn't massive, XML tags can still improve clarity. For example, when generating meal plans, you might group athlete information together:

**VI:** Ngay cả khi phần nội dung được chèn vào không quá lớn, thẻ XML vẫn giúp tăng độ rõ ràng. Chẳng hạn, khi tạo thực đơn dinh dưỡng, bạn có thể gom thông tin vận động viên lại với nhau:

```
<athlete_information>
- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
</athlete_information>
```

> **EN:**
> This makes it explicit that these values represent external input about the athlete, rather than part of your instructions.

**VI:** Điều này thể hiện rõ rằng các giá trị này là dữ liệu đầu vào bên ngoài về vận động viên, chứ không phải một phần trong chỉ dẫn của bạn.

## Key Benefits
## Những lợi ích chính

> **EN:**
> - Most useful when including large amounts of context or data

**VI:** - Hữu ích nhất khi đưa vào lượng lớn ngữ cảnh hoặc dữ liệu

> **EN:**
> - Help serve as clear delimiters for Claude to parse different content types

**VI:** - Đóng vai trò là dấu phân tách rõ ràng để Claude phân tích các loại nội dung khác nhau

> **EN:**
> - Improve Claude's ability to understand the relationship between different parts of your prompt

**VI:** - Cải thiện khả năng hiểu mối liên hệ giữa các phần khác nhau trong prompt của Claude

> **EN:**
> - Make your prompts more maintainable and easier to debug

**VI:** - Giúp prompt dễ bảo trì và dễ gỡ lỗi hơn

> **EN:**
> XML tags are particularly valuable when you're working with complex prompts that mix instructions, data, examples, and other content types. The clearer you can make the structure, the better Claude can understand and respond to your specific needs.

**VI:** Thẻ XML đặc biệt hữu ích khi bạn làm việc với các prompt phức tạp kết hợp nhiều chỉ dẫn, dữ liệu, ví dụ và các loại nội dung khác. Cấu trúc càng rõ ràng, Claude càng hiểu và đáp ứng tốt hơn các nhu cầu cụ thể của bạn.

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
