# 4.4 — Structure with XML tags
**Tiêu đề (VI):** Tạo cấu trúc bằng thẻ XML
- **Khóa học:** Claude with Amazon Bedrock · **Chương 4:** Prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744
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
> The example above shows how unclear boundaries can make it difficult for Claude to parse your intent. By wrapping the sales records in XML tags, you create clear separation between different parts of your prompt.

**VI:** Ví dụ trên cho thấy ranh giới không rõ ràng có thể khiến Claude gặp khó khăn khi phân tích ý định của bạn. Bằng cách bọc dữ liệu bán hàng trong các thẻ XML, bạn tạo ra sự tách biệt rõ ràng giữa các phần khác nhau trong prompt.

## Using XML Tags for Clarity
## Sử dụng thẻ XML để tăng tính rõ ràng

> **EN:**
> XML tags act as delimiters that help Claude understand the structure of your prompt. You can create custom tag names that describe the content they contain:

**VI:** Thẻ XML đóng vai trò như các dấu phân cách (delimiter) giúp Claude hiểu cấu trúc prompt của bạn. Bạn có thể tạo các tên thẻ tùy chỉnh để mô tả nội dung bên trong chúng:

```
<sales_records>
{sales_records}
</sales_records>
```

> **EN:**
> The tag names don't need to follow any official XML specification - you're free to create descriptive names like `sales_records`, `data`, or `records`. More specific names generally work better than generic ones.

**VI:** Tên thẻ không cần tuân theo bất kỳ đặc tả XML chính thức nào — bạn có thể tự do đặt các tên mang tính mô tả như `sales_records`, `data` hoặc `records`. Các tên cụ thể hơn thường mang lại hiệu quả tốt hơn so với tên chung chung.

## A Practical Example
## Một ví dụ thực tế

> **EN:**
> Here's a clear example of why XML tags make a difference. In the "Not Great" version, it's unclear what content represents the buggy code versus the documentation:

**VI:** Dưới đây là một ví dụ rõ ràng cho thấy vì sao thẻ XML tạo nên sự khác biệt. Ở phiên bản "Chưa tốt" (Not Great), không rõ phần nội dung nào là đoạn code bị lỗi và phần nào là tài liệu hướng dẫn:

> **EN:**
> The improved version uses XML tags to clearly separate the different types of content:

**VI:** Phiên bản cải thiện sử dụng thẻ XML để phân tách rõ ràng các loại nội dung khác nhau:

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
> Now Claude can easily distinguish between the code that needs debugging and the documentation that should guide the debugging process.

**VI:** Giờ đây Claude có thể dễ dàng phân biệt giữa đoạn code cần debug và tài liệu dùng để định hướng cho quá trình debug.

## Applying Structure to Your Prompts
## Áp dụng cấu trúc vào prompt của bạn

> **EN:**
> Even when your interpolated content isn't massive, XML tags can still improve clarity. For example, when generating meal plans, you can group athlete information together:

**VI:** Ngay cả khi nội dung được nội suy (interpolate) vào prompt không quá lớn, thẻ XML vẫn có thể cải thiện độ rõ ràng. Ví dụ, khi tạo thực đơn dinh dưỡng, bạn có thể gom thông tin của vận động viên lại với nhau:

```
<athlete_information>
- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
</athlete_information>
```

> **EN:**
> This makes it crystal clear to Claude that this block contains external input about the athlete that should inform the meal plan generation.

**VI:** Điều này giúp Claude thấy rõ ràng rằng khối nội dung này chứa dữ liệu đầu vào bên ngoài về vận động viên, dùng làm cơ sở để tạo thực đơn dinh dưỡng.

## When to Use XML Tags
## Khi nào nên dùng thẻ XML

> **EN:**
> XML tags are most useful when:

**VI:** Thẻ XML hữu ích nhất khi:

> **EN:**
> - You're including large amounts of context or data

**VI:** - Bạn đang đưa vào một lượng lớn ngữ cảnh hoặc dữ liệu

> **EN:**
> - Your prompt contains multiple distinct types of content

**VI:** - Prompt của bạn chứa nhiều loại nội dung tách biệt nhau

> **EN:**
> - You want to make the boundaries between different sections obvious

**VI:** - Bạn muốn làm nổi bật ranh giới giữa các phần khác nhau

> **EN:**
> - You're interpolating content that might be confused with your instructions

**VI:** - Bạn đang chèn nội dung có thể bị nhầm lẫn với các chỉ dẫn (instruction) của mình

> **EN:**
> While you might not see dramatic improvements with simple prompts, XML tags serve as delimiters that help Claude better understand your intent, leading to more consistent and accurate responses.

**VI:** Mặc dù bạn có thể không thấy sự cải thiện đột biến với các prompt đơn giản, thẻ XML đóng vai trò là dấu phân cách giúp Claude hiểu rõ ý định của bạn hơn, từ đó đưa ra các phản hồi nhất quán và chính xác hơn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next topic we are going to examine is the idea of providing structure in your prompt by using XML tags. Now, let me give you a little bit of backstory on this. Very often, whenever we write out a prompt, we're going to interpol ate some amount of content into it, and we've been doing that already. Inside of our example, we have been interpolating some height, weight , goal, and restrictions. Now, each of these values are rather small, but it's entirely possible that we might eventually write a prompt where we need to put in a lot of content into a prompt. For example, examine the prompt on the right hand side. We might decide to paste in 20 pages of sales records and try to get Claude to analyze them in some way.

**VI [00:00]:** Chủ đề tiếp theo chúng ta sẽ tìm hiểu là ý tưởng tạo cấu trúc cho prompt bằng cách sử dụng thẻ XML. Trước tiên, tôi sẽ giải thích một chút về bối cảnh của việc này. Rất thường xuyên, mỗi khi viết một prompt, chúng ta sẽ chèn một lượng nội dung nào đó vào trong đó, và chúng ta đã làm việc này rồi. Trong ví dụ của mình, chúng ta đã chèn một số thông tin như chiều cao, cân nặng, mục tiêu và các hạn chế. Tuy từng giá trị này khá nhỏ, nhưng hoàn toàn có khả năng đến lúc nào đó ta cần viết một prompt phải đưa vào rất nhiều nội dung. Chẳng hạn, hãy xem xét prompt ở phía bên phải. Chúng ta có thể muốn dán vào 20 trang dữ liệu bán hàng và yêu cầu Claude phân tích chúng theo một cách nào đó.

> **EN [00:37]:** Whenever we dump a lot of content into a prompt, it can be a little bit challenging for Claude to figure out exactly what text really means what or how text is actually grouped together. One way that we can make the structure of our prompt a little bit more obvious is by wrapping different pieces of content in XML tags. For example, I might provide a little bit more structure to this prompt on the right by wrapping the sales records right here with an XML tag of sales records, like so. Now there is no official XML tag called specifically sales records. This is a name of a tag that I just made up that will probably give Claude a little bit of insight into the nature of the content that exists inside these tags.

**VI [00:37]:** Mỗi khi chúng ta đổ quá nhiều nội dung vào một prompt, Claude có thể gặp chút khó khăn trong việc xác định chính xác đoạn văn bản nào mang ý nghĩa gì hoặc các đoạn văn bản được nhóm lại với nhau ra sao. Một cách giúp cấu trúc prompt trở nên rõ ràng hơn là bọc từng phần nội dung khác nhau trong các thẻ XML. Ví dụ, tôi có thể tạo cấu trúc rõ hơn cho prompt ở bên phải bằng cách bọc dữ liệu bán hàng ngay tại đây bằng một thẻ XML là sales records, như thế này. Thực tế thì không có thẻ XML chính thức nào tên là sales records cả. Đây chỉ là một tên thẻ tôi tự đặt ra, nhưng nó có thể giúp Claude hiểu phần nào bản chất của nội dung nằm bên trong cặp thẻ này.

> **EN [01:21]:** I could have just as well called this records or perhaps even data. But of course, being a little bit more specific here is definitely better. So providing a tag of something like sales records would probably get us the best output. I want to make sure it's really clear why XML tags like this are necessary. So let me show you a little exaggerated example. In the prompt on the left hand side, I have a leading line of debug my code below using the provided documentation. So this kind of implies two things. It implies that underneath this header statement right here, I have some amount of code that was written by me that is buggy and some amount of documentation as well.

**VI [01:21]:** Tôi hoàn toàn có thể gọi thẻ này là records hay thậm chí là data. Nhưng tất nhiên, đặt tên cụ thể hơn một chút chắc chắn sẽ tốt hơn. Vì vậy, dùng một thẻ kiểu như sales records có lẽ sẽ cho ra kết quả tốt nhất. Tôi muốn làm thật rõ lý do tại sao những thẻ XML như vậy lại cần thiết. Nên hãy để tôi cho bạn xem một ví dụ hơi cường điệu một chút. Trong prompt ở phía bên trái, tôi có dòng mở đầu là debug đoạn code bên dưới bằng tài liệu được cung cấp. Cách viết này ngụ ý hai điều: ngay bên dưới câu tiêu đề này, tôi có một đoạn code do tôi viết đang bị lỗi và một phần tài liệu hướng dẫn nữa.

> **EN [02:00]:** And if you just look at the code that's listed out here, it's absolutely not very clear what content is the code and what content is the actual documentation. One way that we could clarify this to Claude would be to wrap each chunk of code with appropriate XML tags. For example, on the right hand side, I might wrap my code with some XML tags that simply say my code being very direct and obvious, and then the code that represents some amount of documentation in a docs tag, again, being very clear and obvious. Now it is much easier for Claude to understand what code it is trying to debug and which code provides some source of documentation. Let's take this idea of providing structure via XML tags and try to use it to improve our prompt that we are working on back inside of our notebook.

**VI [02:00]:** Và nếu bạn chỉ nhìn vào phần code được liệt kê ở đây, hoàn toàn không rõ đâu là phần code và đâu là phần tài liệu thực sự. Một cách để làm rõ điều này cho Claude là bọc từng khối nội dung bằng các thẻ XML phù hợp. Ví dụ, ở phía bên phải, tôi có thể bọc đoạn code của mình bằng các thẻ XML ghi đơn giản là my code — rất trực diện và rõ ràng — rồi bọc phần tài liệu hướng dẫn trong thẻ docs, một lần nữa rất rõ ràng và dễ hiểu. Giờ đây Claude dễ dàng nhận biết hơn nhiều xem đoạn code nào cần debug và phần nào cung cấp nguồn tài liệu hướng dẫn. Hãy áp dụng ý tưởng tạo cấu trúc bằng thẻ XML này để thử cải thiện prompt mà chúng ta đang làm trong notebook nhé.

> **EN [02:44]:** Now unfortunately in this particular scenario, we don't really have a big blob of content that we really need to delineate in any way. All of our interpolated content, like the height, weight, goal, and restrictions are sufficiently short that Claude is probably not going to be confused by them in any way. Regardless, we can still use some XML tags to make it really clear that this is some kind of external input or maybe some information about the athlete that should be considered when generating the meal plan. So we might decide to wrap this entire block right here with some XML tags that just make it really clear that this is information about the athlete. So I might put in tags like athlete information and then a closing tag on the other side.

**VI [02:44]:** Không may là trong kịch bản cụ thể này, chúng ta không thực sự có một khối nội dung khổng lồ nào cần phải phân tách rạch ròi. Toàn bộ nội dung được chèn vào như chiều cao, cân nặng, mục tiêu và các hạn chế đều đủ ngắn để Claude khó có thể bị nhầm lẫn theo bất kỳ cách nào. Dù vậy, chúng ta vẫn có thể dùng thẻ XML để thể hiện thật rõ rằng đây là dữ liệu đầu vào bên ngoài, hoặc thông tin về vận động viên cần được cân nhắc khi tạo thực đơn dinh dưỡng. Vì thế, chúng ta có thể bọc toàn bộ khối này bằng các thẻ XML để làm rõ đây là thông tin về vận động viên. Chẳng hạn, tôi có thể đặt thẻ mở là athlete information và thẻ đóng tương ứng ở phía bên kia.

> **EN [03:24]:** Now let's try to measure and see whether or not this has any kind of impact on the quality of output. So I'm going to rerun the cell, I'll go down to my eval cell and run this one, and then you might recall that before adding in those XML tags, I had a score of 7.3. So let's see if we go up or down. And I end up going up quite a bit. Now you probably are not going to see an improvement quite this large . As a reminder, I'm using a little bit more simple and basic model just so I get some exaggerated returns in these improvements to the prompt. So if you do not see quite a big a jump in quality, that is totally fine.

**VI [03:24]:** Giờ hãy thử đo lường xem việc này có tác động gì đến chất lượng đầu ra hay không. Tôi sẽ chạy lại cell này, rồi kéo xuống cell eval và chạy nó. Có thể bạn còn nhớ trước khi thêm các thẻ XML đó, tôi đạt điểm 7.3. Hãy xem điểm số tăng hay giảm nhé. Và kết quả là điểm số tăng lên khá nhiều. Có lẽ bạn sẽ không thấy mức cải thiện lớn đến như vậy đâu. Nhắc lại một chút là tôi đang dùng một model đơn giản và cơ bản hơn nhằm khuếch đại mức chênh lệch khi cải thiện prompt. Nên nếu bạn không thấy chất lượng nhảy vọt lớn như vậy thì cũng hoàn toàn bình thường.
