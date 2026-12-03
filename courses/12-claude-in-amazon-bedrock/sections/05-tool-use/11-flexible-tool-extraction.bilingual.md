# 5.11 — Flexible tool extraction
**Tiêu đề (VI):** Trích xuất dữ liệu linh hoạt với tool
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction
- **Bản tiếng Anh nguyên gốc:** [`11-flexible-tool-extraction.en.md`](./11-flexible-tool-extraction.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> Analyze the article below and extract key data. Then call the to_json tool.
>
> <article_text>
> {result["text"]}
> </article_text>
>
> When you call to_json, pass in the following structure:
> {{
>     "title": str # title of the article,
>     "author": str # author of the article,
>     "topics": List[str] # List of topics mentioned in the article
> }}
>
> flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model đã cập nhật trên Claude Academy:
```python
Analyze the article below and extract key data. Then call the to_json tool.

<article_text>
{result["text"]}
</article_text>

When you call to_json, pass in the following structure:
{{
    "title": str # title of the article,
    "author": str # author of the article,
    "topics": List[str] # List of topics mentioned in the article
}}

flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Writing detailed JSON schemas for structured data extraction can be a real pain point when working with AI tools. There's a clever workaround that lets you specify your desired data structure directly in your prompt instead of creating complex schemas.

**VI:** Việc viết các JSON schema chi tiết để trích xuất dữ liệu có cấu trúc có thể là một nỗi phiền toái thực sự khi làm việc với các công cụ AI. Có một giải pháp thay thế khéo léo cho phép bạn chỉ định cấu trúc dữ liệu mong muốn trực tiếp trong prompt thay vì tạo các schema phức tạp.

## The Flexible Schema Approach
## Phương pháp Schema linh hoạt

> **EN:**
> Instead of writing a detailed schema for every data extraction task, you can create one generic tool called `to_json` that accepts any object structure. The key is setting the input schema to allow additional properties, then specifying your exact requirements in the prompt itself.

**VI:** Thay vì viết một schema chi tiết cho từng tác vụ trích xuất dữ liệu, bạn có thể tạo một tool chung gọi là `to_json` chấp nhận mọi cấu trúc object. Điểm mấu chốt là thiết lập input schema để cho phép các thuộc tính bổ sung, sau đó chỉ định chính xác các yêu cầu của bạn ngay trong prompt.

> **EN:**
> This approach removes a major pain point - constantly writing and managing large JSON schemas. The results won't be quite as good as a dedicated schema, but you'll still get high-quality JSON output with much less setup work.

**VI:** Phương pháp này loại bỏ một trở ngại lớn — phải liên tục viết và quản lý các JSON schema đồ sộ. Kết quả sẽ không tốt bằng một schema chuyên biệt, nhưng bạn vẫn nhận được đầu ra JSON chất lượng cao với ít công sức thiết lập hơn nhiều.

## How It Works
## Cách hoạt động

> **EN:**
> The process is straightforward:

**VI:** Quy trình thực hiện rất đơn giản:

> **EN:**
> - Create a single flexible schema that accepts any object structure

**VI:** - Tạo một schema linh hoạt duy nhất chấp nhận mọi cấu trúc object

> **EN:**
> - In your prompt, specify exactly what data structure you want

**VI:** - Trong prompt, chỉ định chính xác cấu trúc dữ liệu bạn muốn

> **EN:**
> - Tell Claude to call the `to_json` tool with your specified structure

**VI:** - Yêu cầu Claude gọi tool `to_json` với cấu trúc bạn đã chỉ định

> **EN:**
> - Use `tool_choice` to force Claude to use your tool

**VI:** - Sử dụng `tool_choice` để bắt buộc Claude dùng tool của bạn

## Setting Up the Prompt
## Thiết lập Prompt

> **EN:**
> When writing your prompt, be very explicit about the structure you want. Here's an example of how to structure your request:

**VI:** Khi viết prompt, hãy mô tả thật rõ ràng về cấu trúc bạn mong muốn. Dưới đây là ví dụ về cách cấu trúc yêu cầu của bạn:

```
Analyze the article below and extract key data. Then call the to_json tool.

<article_text>
{result["text"]}
</article_text>

When you call to_json, pass in the following structure:
{{
"title": str # title of the article,
"author": str # author of the article,
"topics": List[str] # List of topics mentioned in the article
}}
```

## Making the API Call
## Thực hiện lời gọi API

> **EN:**
> The API call uses the flexible schema and forces tool usage:

**VI:** Lời gọi API sử dụng schema linh hoạt và bắt buộc việc sử dụng tool:

```
flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
```

## Easy Structure Changes
## Thay đổi cấu trúc dễ dàng

> **EN:**
> The real advantage becomes clear when you need to modify your data structure. Instead of rewriting an entire schema, you simply update your prompt. Want to add a field for the number of topics? Just add one line:

**VI:** Lợi thế thực sự sẽ thể hiện rõ khi bạn cần chỉnh sửa cấu trúc dữ liệu. Thay vì viết lại toàn bộ schema, bạn chỉ cần cập nhật prompt. Bạn muốn thêm một trường cho số lượng chủ đề? Chỉ cần thêm một dòng:

```
"num_topics": int # Number of topics mentioned
```

> **EN:**
> That's it - no schema modifications needed.

**VI:** Vậy là xong — không cần chỉnh sửa schema.

## When to Use Each Approach
## Khi nào nên dùng từng hướng tiếp cận

> **EN:**
> The flexible schema approach works great for:

**VI:** Phương pháp schema linh hoạt hoạt động rất hiệu quả cho:

> **EN:**
> - Rapid prototyping and experimentation

**VI:** - Tạo nguyên mẫu nhanh và thử nghiệm

> **EN:**
> - Simple data extraction tasks

**VI:** - Các tác vụ trích xuất dữ liệu đơn giản

> **EN:**
> - Situations where you frequently change data requirements

**VI:** - Các tình huống mà bạn thường xuyên thay đổi yêu cầu dữ liệu

> **EN:**
> Stick with dedicated schemas for:

**VI:** Hãy gắn bó với các schema chuyên biệt cho:

> **EN:**
> - Critical production data extraction tasks

**VI:** - Các tác vụ trích xuất dữ liệu quan trọng trên môi trường production

> **EN:**
> - Complex nested data structures

**VI:** - Các cấu trúc dữ liệu lồng nhau phức tạp

> **EN:**
> - When you need the highest possible accuracy

**VI:** - Khi bạn cần độ chính xác cao nhất có thể

> **EN:**
> The flexible approach gives you about 90% of the quality with 10% of the setup work, making it perfect for most use cases where you need structured data extraction without the schema management overhead.

**VI:** Phương pháp linh hoạt mang lại cho bạn khoảng 90% chất lượng với chỉ 10% công sức thiết lập, rất phù hợp cho hầu hết các trường hợp sử dụng cần trích xuất dữ liệu có cấu trúc mà không phải gánh nặng quản lý schema.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Without a doubt, the number one downside to making use of tools for structured data extraction is having to write and manage these really big JSON schemas. So in this video, I'm going to show you a little trick to alleviate that pain. So here's what we're going to do. We are going to make one single schema with a name of something like to JSON. And then we will tell Claude that the inputs to it is going to be an object that has as many properties as Claude wants to add. Then inside of our prompt, we will write out the actual structure that we want. So the actual listing of different properties that we expect and the different types. And then we will tell Claude to call this tool and pass in some argument that follows the structure that we listed out in our prompt. Now yet again, this is another scenario we're taking a look at an example is the easiest way to understand what's going on. So let's go through a quick example. All right, so back over here, I want to again scroll up a little bit and find that section with tool schemas.

**VI [00:00]:** Không còn nghi ngờ gì nữa, nhược điểm lớn nhất của việc dùng tool để trích xuất dữ liệu có cấu trúc là phải viết và quản lý những JSON schema khổng lồ này. Vì vậy trong video này, tôi sẽ chỉ cho bạn một mẹo nhỏ để giảm bớt sự phiền phức đó. Đây là những gì chúng ta sẽ làm. Chúng ta sẽ tạo một schema duy nhất với tên gọi đại loại như `to_json`. Sau đó, chúng ta sẽ nói với Claude rằng đầu vào của nó sẽ là một object có bao nhiêu thuộc tính tùy ý Claude muốn thêm. Tiếp theo, bên trong prompt của mình, chúng ta sẽ viết ra cấu trúc thực tế mà chúng ta mong muốn. Tức là liệt kê cụ thể các thuộc tính khác nhau mà chúng ta kỳ vọng cùng các kiểu dữ liệu tương ứng. Và rồi chúng ta sẽ bảo Claude gọi tool này và truyền vào một tham số tuân theo cấu trúc mà chúng ta đã liệt kê trong prompt. Một lần nữa, đây lại là một tình huống mà việc xem qua ví dụ là cách dễ nhất để hiểu chuyện gì đang diễn ra. Vậy hãy cùng đi qua một ví dụ nhanh nhé. Được rồi, quay lại đây, tôi muốn cuộn lên một chút nữa và tìm phần chứa các tool schema.

> **EN [00:56]:** Inside of here is the article detail schema, which we already used. And if you scroll down, you will find to JSON schema, which has all the same properties and description as what you just saw in that diagram a moment to go. So we're going to make use of this schema as a flexible way of getting any kind of structure of data out of Claude. All right, so I will once again go down to the very bottom of the file and we're going to start in a brand new cell. I will then make my list of messages, add a user message. And to save time as usual, I'm going to do a little bit of copy past ing from the cell above. So I'll go just right here and take that F string, go back down and put it right there.

**VI [00:56]:** Bên trong đây là schema chi tiết bài viết mà chúng ta đã dùng trước đó. Và nếu bạn cuộn xuống, bạn sẽ thấy `to_json` schema, chứa toàn bộ các thuộc tính và mô tả giống hệt như những gì bạn vừa thấy trong sơ đồ cách đây ít phút. Vì vậy, chúng ta sẽ tận dụng schema này như một cách linh hoạt để lấy ra bất kỳ loại cấu trúc dữ liệu nào từ Claude. Được rồi, một lần nữa tôi sẽ đi xuống tận cuối file và chúng ta sẽ bắt đầu trong một cell hoàn toàn mới. Sau đó, tôi sẽ tạo danh sách `messages` của mình, thêm một user message. Và như thường lệ, để tiết kiệm thời gian, tôi sẽ sao chép và dán một chút từ cell phía trên. Vậy nên tôi sẽ vào ngay đây, lấy f-string đó, quay xuống dưới và đặt nó vào ngay đó.

> **EN [01:39]:** I'm then going to update the prompt to tell Claude to call the to JSON tool. And then underneath article text, I'm going to be very clear with Claude and tell it exactly how to call that tool. So I'll say something to the effect of when you call to JSON, pass in the following structure. And then I will list out all the different properties that we need. Now notice we are in an F string here, so we need to use escape curly braces, which means we just need to double them up. And then I will list out the title. And I'll put in a little comment here. So I'll say it should be a string. And this is going to be the title of the article. I'll copy that and replace with author. And then topics will be a list of strings and say a list of topics mentioned in the article. Okay, so there is our user message.

**VI [01:39]:** Tiếp theo, tôi sẽ cập nhật prompt để bảo Claude gọi tool `to_json`. Và ngay bên dưới phần nội dung bài viết, tôi sẽ nói thật rõ ràng với Claude và chỉ cho nó chính xác cách gọi tool đó. Tôi sẽ viết đại ý là khi bạn gọi `to_json`, hãy truyền vào cấu trúc sau đây. Rồi tôi sẽ liệt kê ra tất cả các thuộc tính khác nhau mà chúng ta cần. Lưu ý rằng chúng ta đang ở trong một f-string, nên cần thoát dấu ngoặc nhọn, nghĩa là chỉ cần viết gấp đôi chúng lên. Sau đó tôi sẽ liệt kê `title`. Và tôi sẽ thêm một dòng chú thích nhỏ ở đây để nói rằng nó phải là một chuỗi, và đây sẽ là tiêu đề của bài viết. Tôi sẽ sao chép dòng đó và thay bằng `author`. Còn `topics` sẽ là một danh sách các chuỗi và ghi chú là danh sách các chủ đề được đề cập trong bài viết. Được rồi, vậy là chúng ta đã có user message.

> **EN [02:38]:** So now we are going to call Claude, we will get some flexible result. Just to distinguish from our earlier result variables, we declared early inside of this file. We'll call chat, pass in our messages. And then we do need to provide our list of tools. Don't forget about that. So we want to use our to JSON schema. And we want to force a tool use here. So we'll pass in a tool choice. And we want to use the tool that is named to JSON. All right, let's run this and see how we do. So I'll print out flexible results. And now once again, there's our results. So we've got our input with a title, author, and then our list of topics. And so you can see right away that life is a lot easier when we are making use of this style of tool based extraction, because now if we need to change the structure of data coming out, all we have to do is make a very simple edit inside of this prompt. So if I also want to get maybe the number topics about just numb topics,

**VI [02:38]:** Bây giờ chúng ta sẽ gọi Claude và nhận về biến `flexible_result`, chỉ để phân biệt với các biến kết quả trước đó mà chúng ta đã khai báo ở đầu file này. Chúng ta sẽ gọi `chat`, truyền vào `messages`. Và chúng ta cũng cần cung cấp danh sách các tool nữa, đừng quên điều đó nhé. Vậy chúng ta muốn dùng `to_json_schema`, và chúng ta muốn bắt buộc việc sử dụng tool (tool use) ở đây. Vì vậy, chúng ta sẽ truyền vào `tool_choice` và chọn sử dụng tool có tên là `to_json`. Được rồi, hãy chạy đoạn này và xem kết quả thế nào. Tôi sẽ in `flexible_result` ra. Và một lần nữa, đây là kết quả của chúng ta. Chúng ta đã nhận được đầu vào gồm `title`, `author`, và danh sách `topics`. Bạn có thể thấy ngay rằng mọi thứ trở nên nhẹ nhàng hơn rất nhiều khi sử dụng kiểu trích xuất dựa trên tool như thế này, bởi vì giờ đây nếu cần thay đổi cấu trúc dữ liệu đầu ra, tất cả những gì chúng ta phải làm là thực hiện một chỉnh sửa cực kỳ đơn giản ngay bên trong prompt này. Chẳng hạn, nếu tôi cũng muốn lấy thêm số lượng chủ đề, ví dụ đặt là `num_topics`,

> **EN [03:44]:** let's make that an integer and say number of topics mentioned. And that's all we have to do. So I'd rerun that. Once it's done, we can print out flexible results again. And now we should see number of topics listed as well. All right, so again, this is a much, much more easy way of specifying the exact structure of the data that you want when you're making use of tool based extraction. The one downside here is that your results in general are not going to be quite as good as writing out a dedicated schema. But you're still going to get JSON. And it's still going to be high quality JSON. Just at some extreme levels, you might notice that you're not getting quite as nice a structure as you might expect. So if you are writing a very critical data extraction task, you might want to go with the more hard coded structure, which we saw back over here, where you specifically list out all the different properties you expect to see inside of a schema like this.

**VI [03:44]:** hãy để nó là một số nguyên và ghi chú là số lượng chủ đề được đề cập. Và đó là tất cả những gì chúng ta cần làm. Tôi sẽ chạy lại đoạn đó. Sau khi chạy xong, chúng ta có thể in `flexible_result` ra một lần nữa. Và bây giờ chúng ta sẽ thấy số lượng chủ đề cũng được liệt kê. Được rồi, một lần nữa, đây là một cách dễ dàng hơn rất nhiều để chỉ định chính xác cấu trúc dữ liệu bạn muốn khi sử dụng phương pháp trích xuất dựa trên tool. Nhược điểm duy nhất ở đây là nhìn chung kết quả của bạn sẽ không tốt bằng việc viết riêng một schema chuyên biệt. Nhưng bạn vẫn sẽ nhận được JSON, và đó vẫn là JSON chất lượng cao. Chỉ là ở một số mức độ phức tạp cao, bạn có thể nhận thấy cấu trúc nhận được không hoàn hảo như mong đợi. Vì vậy, nếu bạn đang viết một tác vụ trích xuất dữ liệu cực kỳ quan trọng, bạn có thể muốn dùng cấu trúc được định nghĩa cứng như chúng ta đã thấy ở phía trên, nơi bạn liệt kê cụ thể tất cả các thuộc tính khác nhau mà bạn kỳ vọng sẽ thấy bên trong một schema như thế này.
