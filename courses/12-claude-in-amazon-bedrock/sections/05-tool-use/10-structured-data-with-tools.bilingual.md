# 5.10 — Structured data with tools
**Tiêu đề (VI):** Dữ liệu có cấu trúc với tools
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data-with-tools
- **Bản tiếng Anh nguyên gốc:** [`10-structured-data-with-tools.en.md`](./10-structured-data-with-tools.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> article_details_schema = {
>     "toolSpec": {
>         "name": "article_details",
>         "description": "Extracts key information from an article",
>         "inputSchema": {
>             "json": {
>                 "type": "object",
>                 "properties": {
>                     "title": {
>                         "type": "string",
>                         "description": "The title of the article"
>                     },
>                     "author": {
>                         "type": "string", 
>                         "description": "The author's name"
>                     },
>                     "topics": {
>                         "type": "array",
>                         "items": {"type": "strin
>
> messages = []
> add_user_message(messages, f"""
> Analyze the article below and extract key data. Then call the article_details tool.
>
> <article_text>
> {article_text}
> </article_text>
> """)
>
> result = chat(messages, tools=[article_details_schema], tool_choice="article_details")
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
```python
article_details_schema = {
    "toolSpec": {
        "name": "article_details",
        "description": "Extracts key information from an article",
        "inputSchema": {
            "json": {
                "type": "object",
                "properties": {
                    "title": {
                        "type": "string",
                        "description": "The title of the article"
                    },
                    "author": {
                        "type": "string", 
                        "description": "The author's name"
                    },
                    "topics": {
                        "type": "array",
                        "items": {"type": "strin

messages = []
add_user_message(messages, f"""
Analyze the article below and extract key data. Then call the article_details tool.

<article_text>
{article_text}
</article_text>
""")

result = chat(messages, tools=[article_details_schema], tool_choice="article_details")
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Earlier in this course, we covered how to get structured output from Claude using message pre-fills and stop sequences. While that approach works well and is easy to set up, we can get more reliable output using tools. This method is more complex to implement, but it provides better consistency when extracting structured data like JSON.

**VI:** Trước đó trong khóa học này, chúng ta đã tìm hiểu cách nhận dữ liệu đầu ra có cấu trúc (structured output) từ Claude bằng kỹ thuật điền trước tin nhắn (message pre-fill) và stop sequence. Dù cách tiếp cận này hoạt động hiệu quả và dễ thiết lập, chúng ta vẫn có thể nhận được kết quả đáng tin cậy hơn nữa khi sử dụng tools. Phương pháp này triển khai phức tạp hơn, nhưng mang lại tính nhất quán cao hơn khi trích xuất dữ liệu có cấu trúc như JSON.

## Why Learn Both Approaches?
## Tại sao nên học cả hai cách tiếp cận?

> **EN:**
> You might wonder why we didn't just start with tools if they're more reliable. The answer is simple: tools require significantly more setup and complexity. Having both techniques available gives you flexibility - sometimes you'll want the quick prompt-based approach, other times you'll need the reliability that tools provide.

**VI:** Bạn có thể thắc mắc vì sao chúng ta không bắt đầu ngay với tools nếu chúng đáng tin cậy hơn. Câu trả lời rất đơn giản: tools đòi hỏi nhiều bước thiết lập và có độ phức tạp cao hơn đáng kể. Việc nắm trong tay cả hai kỹ thuật sẽ mang lại cho bạn sự linh hoạt — đôi khi bạn muốn cách tiếp cận nhanh gọn dựa trên prompt, những lúc khác bạn lại cần độ tin cậy mà tools mang lại.

## How Tool-Based Structured Output Works
## Cách thức hoạt động của structured output dựa trên tool

> **EN:**
> The core concept is straightforward: instead of asking Claude to format its response as JSON, you create a tool whose input parameters match the exact structure of data you want to extract. Claude then "calls" this tool with the extracted data as arguments.

**VI:** Ý tưởng cốt lõi rất đơn giản: thay vì yêu cầu Claude định dạng phản hồi dưới dạng JSON, bạn tạo một tool có các tham số đầu vào khớp chính xác với cấu trúc dữ liệu bạn muốn trích xuất. Sau đó, Claude sẽ "gọi" tool này với dữ liệu đã trích xuất làm các tham số truyền vào.

> **EN:**
> Here's the process:

**VI:** Quy trình thực hiện như sau:

> **EN:**
> - Write a JSON schema that describes the structure of data you want

**VI:** - Viết một JSON schema mô tả cấu trúc dữ liệu bạn mong muốn

> **EN:**
> - Create a tool with that schema as its input specification

**VI:** - Tạo một tool sử dụng schema đó làm đặc tả đầu vào (input specification)

> **EN:**
> - Send your data and the tool schema to Claude

**VI:** - Gửi dữ liệu của bạn cùng tool schema tới Claude

> **EN:**
> - Force Claude to use the tool with the `toolChoice` parameter

**VI:** - Ép buộc Claude sử dụng tool đó thông qua tham số `toolChoice`

> **EN:**
> - Extract the structured data from the tool call arguments

**VI:** - Trích xuất dữ liệu có cấu trúc từ các tham số của tool call

> **EN:**
> The flow looks like this: your server sends a prompt asking Claude to analyze data and call a specific tool. Claude responds with a tool use message containing the extracted JSON data. At that point, you simply take the data and end the conversation - no follow-up needed.

**VI:** Luồng xử lý diễn ra như sau: server của bạn gửi một prompt yêu cầu Claude phân tích dữ liệu và gọi một tool cụ thể. Claude phản hồi bằng một thông điệp tool use chứa dữ liệu JSON đã trích xuất. Lúc này, bạn chỉ việc lấy dữ liệu đó và kết thúc cuộc hội thoại — không cần bước trao đổi tiếp theo nào nữa.

## Controlling Tool Usage
## Kiểm soát việc sử dụng tool

> **EN:**
> When using tools for structured output, you want to guarantee that Claude uses your extraction tool. The `toolChoice` parameter gives you three options:

**VI:** Khi sử dụng tools để tạo structured output, bạn muốn đảm bảo rằng Claude chắc chắn dùng tool trích xuất của bạn. Tham số `toolChoice` cung cấp cho bạn ba tùy chọn:

> **EN:**
> - `{"toolChoice": {"auto": {}}}` - Model decides if it needs to use a tool (default)

**VI:** - `{"toolChoice": {"auto": {}}}` - Model tự quyết định xem có cần dùng tool hay không (mặc định)

> **EN:**
> - `{"toolChoice": {"any": {}}}` - Model must use a tool, but can choose which one

**VI:** - `{"toolChoice": {"any": {}}}` - Model bắt buộc phải dùng một tool, nhưng có thể tự chọn tool nào

> **EN:**
> - `{"toolChoice": {"tool": {"name": "tool-name"}}}` - Model must use the specified tool

**VI:** - `{"toolChoice": {"tool": {"name": "tool-name"}}}` - Model bắt buộc phải dùng đúng tool được chỉ định

> **EN:**
> For structured output, you'll almost always want the third option to ensure Claude uses your extraction tool.

**VI:** Đối với structured output, hầu như bạn sẽ luôn muốn dùng tùy chọn thứ ba để đảm bảo Claude sử dụng tool trích xuất của bạn.

## Practical Example
## Ví dụ thực tế

> **EN:**
> Let's say you want to extract the title, author, and key topics from an article. First, you'd create a tool schema:

**VI:** Giả sử bạn muốn trích xuất tiêu đề, tác giả và các chủ đề chính từ một bài viết. Trước tiên, bạn sẽ tạo một tool schema:

```
article_details_schema = {
"toolSpec": {
"name": "article_details",
"description": "Extracts key information from an article",
"inputSchema": {
"json": {
"type": "object",
"properties": {
"title": {
"type": "string",
"description": "The title of the article"
},
"author": {
"type": "string",
"description": "The author's name"
},
"topics": {
"type": "array",
"items": {"type": "string"},
"description": "List of key topics mentioned"
}
},
"required": ["title", "author", "topics"]
}
}
}
}
```

> **EN:**
> Then you'd call Claude with your data and force it to use the tool:

**VI:** Sau đó, bạn gọi Claude kèm theo dữ liệu của mình và ép buộc model sử dụng tool đó:

```
messages = []
add_user_message(messages, f"""
Analyze the article below and extract key data. Then call the article_details tool.

<article_text>
{article_text}
</article_text>
""")

result = chat(messages, tools=[article_details_schema], tool_choice="article_details")
```

> **EN:**
> Claude will respond with a tool use message containing the extracted data in the exact format you specified. The tool call arguments will contain your structured JSON data, ready to use in your application.

**VI:** Claude sẽ phản hồi bằng một thông điệp tool use chứa dữ liệu đã trích xuất theo đúng định dạng bạn đã chỉ định. Các tham số của tool call sẽ chứa dữ liệu JSON có cấu trúc của bạn, sẵn sàng để đưa vào sử dụng trong ứng dụng.

## Key Benefits
## Những lợi ích chính

> **EN:**
> - More reliable than prompt-based extraction

**VI:** - Đáng tin cậy hơn so với cách trích xuất dựa trên prompt

> **EN:**
> - Guaranteed structure matching your schema

**VI:** - Đảm bảo cấu trúc khớp chính xác với schema của bạn

> **EN:**
> - No need for message pre-fills or stop sequences

**VI:** - Không cần sử dụng message pre-fill hay stop sequence

> **EN:**
> - Built-in validation through the tool schema

**VI:** - Có sẵn cơ chế kiểm tra tính hợp lệ (validation) thông qua tool schema

> **EN:**
> The main tradeoff is complexity - you need to write detailed schemas and handle tool responses. But when you need consistent, reliable structured output, tools are the way to go.

**VI:** Sự đánh đổi chính nằm ở độ phức tạp — bạn cần viết các schema chi tiết và xử lý phản hồi từ tool. Nhưng khi bạn cần structured output nhất quán và đáng tin cậy, tools chính là lựa chọn tối ưu.

#### Downloads
#### Tải xuống

> **EN:**
> - [003_structured_data.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276765) *(tải từ trang bài học)*

**VI:** - [003_structured_data.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276765) *(tải từ trang bài học)*

> **EN:**
> - [004_structured_data_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276765) *(tải từ trang bài học)*

**VI:** - [004_structured_data_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276765) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Earlier on inside this course, we spoke about how to get structured output from Claude by using some clever techniques. In particular, we discussed using a message pre-fill and stop sequences, along with a carefully structured prompt in order to get some JSON out of Claude. Now this definitely worked well and it was very easy to set up, but we can get some more reliable output by a very clever use of tools. So we're going to take a look at how we can implement structured output using tools alone without having to worry about any message pre-filling or stop sequences. Now I anticipate one of your very first questions is going to be, why did we learn about this style of structured output when we could have just used tools all along?

**VI [00:00]:** Trước đó trong khóa học này, chúng ta đã nói về cách nhận structured output từ Claude bằng một số kỹ thuật khéo léo. Cụ thể, chúng ta đã thảo luận về việc kết hợp message pre-fill và stop sequence cùng với một prompt được cấu trúc cẩn thận để thu về dữ liệu JSON từ Claude. Cách này chắc chắn hoạt động tốt và rất dễ thiết lập, nhưng chúng ta có thể nhận được kết quả đáng tin cậy hơn nữa bằng cách tận dụng tools một cách thông minh. Vì vậy, chúng ta sẽ cùng xem cách triển khai structured output chỉ bằng tools mà không cần bận tâm đến việc điền trước tin nhắn hay stop sequence nữa. Tôi đoán một trong những câu hỏi đầu tiên của bạn sẽ là: tại sao chúng ta phải học kiểu structured output kia trong khi hoàn toàn có thể dùng tools ngay từ đầu?

> **EN [00:39]:** Well, the answer is very simple. Using tools for structured output is a lot more set up, there's a lot more complexity. So having both these abilities of getting structured data at your disposal is really valuable because in some scenarios, you might want to just make use of this prompt-based structured output. In other scenarios, you might want to make use of tools. All right, so let's take a look at how we can make use of tools to generate structured data. Now as I just mentioned, this is a alternate method of extracting structured data, primarily JSON out of some data source. This is more reliable than past techniques we took a look at, but again, much more complex to set up. The general idea here is that we are going to write out a JSON schema spec for a tool whose inputs are going to be the structure of data that we are looking for. So back over here a moment ago, when we looked at this prompt, we can imagine that we were asking Claude to take a look at a financial statement and extract a balance that was an integer and a list of key insights that was going to be a list of strings. So if we wanted to approach this using tool-based structured output, we would write out a JSON schema spec where the inputs would be a

**VI [00:39]:** Câu trả lời rất đơn giản. Việc dùng tools cho structured output đòi hỏi nhiều bước thiết lập hơn và phức tạp hơn nhiều. Vì thế, việc nắm vững cả hai cách lấy dữ liệu có cấu trúc trong tay sẽ rất giá trị, bởi trong một số tình huống, bạn chỉ muốn dùng structured output dựa trên prompt, còn ở những tình huống khác, bạn lại muốn sử dụng tools. Được rồi, hãy cùng xem cách chúng ta có thể tận dụng tools để tạo dữ liệu có cấu trúc. Như tôi vừa đề cập, đây là một phương pháp thay thế để trích xuất dữ liệu có cấu trúc — chủ yếu là JSON — từ một nguồn dữ liệu nào đó. Cách này đáng tin cậy hơn các kỹ thuật trước đây chúng ta đã xem, nhưng một lần nữa, việc thiết lập phức tạp hơn nhiều. Ý tưởng chung ở đây là chúng ta sẽ viết một đặc tả JSON schema cho một tool mà phần đầu vào của nó chính là cấu trúc dữ liệu mà chúng ta đang tìm kiếm. Quay lại một chút với prompt lúc nãy, hãy hình dung chúng ta đang yêu cầu Claude xem xét một báo cáo tài chính và trích xuất số dư (balance) dưới dạng số nguyên cùng một danh sách các nhận định chính (key insights) dưới dạng danh sách chuỗi. Nếu muốn tiếp cận bài toán này bằng structured output dựa trên tool, chúng ta sẽ viết một đặc tả JSON schema trong đó đầu vào gồm một

> **EN [01:43]:** balance that's going to be an integer and key insights that's going to be a list of strings. Then we're going to feed this JSON schema spec into Claude along with the financial data that we might want to get some information out of. Now at this point, let me show you a diagram of the flow because it's a lot easier to understand in diagram format. Okay, so just as before, we are going to write out a reasonable prompt for Claude. So we might say analyze a filing financial statement and then call some provided tool. Along with this prompt with all the statement data inside of it, we'll also provide that schema. So that's going to go off to Claude. Claude is going to take a look at the prompt. It's going to see the tool that is available to it. And it's going to say, Oh, fantastic. I will call this financial analysis tool. And I'll make sure that I provide arguments that match this structure right here. So Claude is then going to respond back to us with a assistant message that presumably will have just one tool use part. And then we'll say, I want to call the financial analysis tool. And here is the input to it. And the input will be

**VI [01:43]:** số dư (balance) có kiểu số nguyên và các nhận định chính (key insights) là một danh sách các chuỗi. Sau đó, chúng ta sẽ đưa đặc tả JSON schema này vào Claude cùng với dữ liệu tài chính mà chúng ta muốn trích xuất thông tin. Lúc này, hãy để tôi cho bạn xem sơ đồ luồng xử lý vì xem dưới dạng sơ đồ sẽ dễ hiểu hơn nhiều. Được rồi, cũng giống như trước đây, chúng ta sẽ viết một prompt hợp lý cho Claude. Chẳng hạn, chúng ta có thể yêu cầu phân tích báo cáo tài chính đã nộp rồi gọi một tool được cung cấp sẵn. Cùng với prompt chứa toàn bộ dữ liệu báo cáo bên trong, chúng ta cũng sẽ cung cấp schema đó. Toàn bộ thông tin này sẽ được gửi tới Claude. Claude sẽ xem xét prompt, nhận thấy tool khả dụng và phản hồi kiểu: "Tuyệt vời, tôi sẽ gọi tool phân tích tài chính này và đảm bảo cung cấp các tham số khớp với cấu trúc ngay đây." Sau đó, Claude sẽ trả về cho chúng ta một thông điệp từ assistant, nhiều khả năng chỉ có một phần tool use duy nhất. Trong đó model cho biết muốn gọi tool phân tích tài chính cùng với dữ liệu đầu vào đi kèm. Và phần đầu vào đó chính là

> **EN [02:45]:** the extracted JSON that we are looking for. So it's going to be exactly these arguments right here. Our balance that's a number and the key insights that is a string. So once we get that assistant message, this part is the worst part because I honestly feel bad for Claude. We basically take that JSON data right there. And we just said, Claude, Hey, thanks for the data. We're out. We got what we were looking for. And we don't continue the message from beyond that point. Because at this point, we got the data we were looking for. We got those arguments. We got that extracted data. And so there's no need for us to do any follow up in this conversation at all.

**VI [02:45]:** đoạn JSON được trích xuất mà chúng ta đang tìm kiếm. Nó sẽ khớp chính xác với các tham số này: số dư (balance) là một con số và các nhận định chính (key insights) là chuỗi. Ngay khi nhận được thông điệp từ assistant đó — đoạn này hơi "phũ" một chút vì thực lòng tôi cũng thấy tội cho Claude — về cơ bản chúng ta chỉ việc lấy dữ liệu JSON ngay tại đó và kiểu như nói: "Claude à, cảm ơn vì dữ liệu nhé, tụi tôi xong rồi, đã có thứ mình cần rồi." Và chúng ta không tiếp tục chuỗi tin nhắn sau điểm đó nữa. Bởi vì tại thời điểm này, chúng ta đã có dữ liệu mình muốn, đã có các tham số và dữ liệu trích xuất đó rồi. Do đó, hoàn toàn không cần bất kỳ bước trao đổi tiếp theo nào trong cuộc hội thoại này nữa.

> **EN [03:22]:** We can just take the data and use it for whatever purpose we have. So that is the general idea behind using tools for generating structured data. Now again, best way to really understand this is to take a look at an example. So I would encourage you to download another notebook here. Its name is 003 structure data in the current module. I've got a lot of setup code in here, some example tool schemas. And I've got a little example of a very simple data generation. So I'm asking Claude right now to write out a one paragraph article about computer science. And I ask it to include a title and an author name. So this is some data. Now let's just imagine that this data was not generated by Claude. Let's imagine that maybe we have this article from some other source and we want to extract information from it. Maybe we want to extract specifically the title right here, the author, and then maybe some primary topics that are mentioned inside of the article. And we want to extract all this as JSON. So we could use the old technique we saw,

**VI [03:22]:** Chúng ta có thể lấy ngay dữ liệu đó để sử dụng cho bất kỳ mục đích nào mình muốn. Đó chính là ý tưởng tổng quát đằng sau việc dùng tools để tạo dữ liệu có cấu trúc. Một lần nữa, cách tốt nhất để thực sự hiểu rõ điều này là xem qua một ví dụ. Vì vậy, tôi khuyến khích bạn tải về một notebook khác ở đây, tên là 003 structure data trong học phần hiện tại. Tôi đã chuẩn bị sẵn nhiều đoạn mã thiết lập, một vài tool schema mẫu, cùng một ví dụ nhỏ về việc tạo dữ liệu rất đơn giản. Hiện tại tôi đang yêu cầu Claude viết một bài báo dài một đoạn văn về khoa học máy tính và đính kèm tiêu đề cùng tên tác giả. Vậy là ta có một ít dữ liệu. Bây giờ hãy thử tưởng tượng dữ liệu này không phải do Claude tạo ra, mà là một bài viết chúng ta thu thập từ nguồn khác và muốn trích xuất thông tin từ đó. Chẳng hạn, chúng ta muốn trích xuất cụ thể tiêu đề ở đây, tác giả, và một số chủ đề chính được đề cập trong bài viết, rồi xuất tất cả dưới dạng JSON. Như vậy, chúng ta có thể dùng kỹ thuật cũ đã học,

> **EN [04:26]:** where we write out a prompt, we do the message prefilling and some stop sequences and we write out the structure of JSON that we are looking for. But another way we could do this is by making use of tool based data extraction. So let me show you how we would do that. Step one, we would write out our tool schema. Now again, just to save us a whole bunch of time, I have already authored a tool schema for you. It's inside of this tool schema section. So it's called article details schema. And you can take a look at the description. But the primary part that we really care about here is the fact that we are asking for input to this kind of fake tool here of a title, an author, and a list of topics. So now that we have this tool schema, we're going to make a request to Claude, we are going to ask it to take this text right here, extract the key data, and call that tool that you just saw with all the data that has been extracted. So let me show you how we'd write out the code for that. First, I'm going to make a new list of messages. I'm going to

**VI [04:26]:** nơi chúng ta viết prompt, dùng message prefilling cùng một vài stop sequence và mô tả cấu trúc JSON mong muốn. Nhưng một cách khác để làm việc này là tận dụng việc trích xuất dữ liệu dựa trên tool. Để tôi hướng dẫn bạn cách thực hiện nhé. Bước một, chúng ta sẽ viết tool schema. Một lần nữa, để tiết kiệm thời gian, tôi đã tạo sẵn một tool schema cho bạn trong phần tool schema này rồi. Nó có tên là article details schema. Bạn có thể xem qua phần mô tả, nhưng điều quan trọng nhất chúng ta cần quan tâm ở đây là chúng ta đang yêu cầu đầu vào cho tool giả lập này gồm tiêu đề (title), tác giả (author) và danh sách các chủ đề (topics). Giờ khi đã có tool schema này, chúng ta sẽ gửi request tới Claude, yêu cầu nó lấy đoạn văn bản ngay đây, trích xuất các dữ liệu chính và gọi tool bạn vừa thấy kèm toàn bộ dữ liệu đã trích xuất. Hãy xem cách viết code cho bước này nhé. Đầu tiên, tôi sẽ tạo một danh sách messages mới. Tôi sẽ

> **EN [05:28]:** add in a user message. And I'm going to make it a multi line f string . There we go. And I'm going to ask Claude to analyze the article below and extract key data, then call the article details tool. And I'll use some XML tags, and I'll put in my article text. And that's going to come from our variable up here, result text. So I'm going to assume you ran the cell result text should contain all the article text that was generated. So I'm going to refer to result text right there.

**VI [05:28]:** thêm một user message vào, dưới dạng một f-string nhiều dòng. Xong rồi. Tôi sẽ yêu cầu Claude phân tích bài viết bên dưới, trích xuất các dữ liệu chính rồi gọi tool article details. Tôi cũng dùng một vài thẻ XML và đưa nội dung bài viết vào, lấy từ biến result text ở phía trên. Tôi giả định là bạn đã chạy cell đó rồi nên result text sẽ chứa toàn bộ nội dung bài viết vừa được tạo ra. Vì vậy tôi sẽ tham chiếu tới biến result text ngay tại đây.

> **EN [06:15]:** All right, so that is our user message as a part of a brand new conversation that we are starting. So now we are going to call chat, pass in our messages, and list out the different tools we want to include. And in this case, we want to include that article details schema. Now when Claude sees this, we really want to make sure that Claude makes use of this tool. So this would be a really good place to make use of that setting that we discussed a little bit ago, specifically the tool choice setting. Remember, by default, Claude is going to decide if it needs to use a tool or not. But if we want to, we can force Claude to make use of a specific tool by adding in something like this inside of our request parameters. So we'll put in tool choice inside their dictionary with tool name, and then the name of the tool to call. So this would be a perfect scenario of making use of this option, because we're going to force Claude to make use of this provided tool. Now to add in this option, I have already done a little bit of work on the chat function for us. Let me show you what I did. If we scroll up the implementation of the chat

**VI [06:15]:** Được rồi, đó là user message cho cuộc hội thoại hoàn toàn mới mà chúng ta sắp bắt đầu. Bây giờ chúng ta sẽ gọi hàm chat, truyền vào danh sách messages và liệt kê các tool muốn đính kèm. Trong trường hợp này, chúng ta muốn đưa vào article details schema vừa rồi. Khi Claude nhận được yêu cầu này, chúng ta cần đảm bảo chắc chắn rằng Claude sẽ sử dụng tool đó. Đây chính là lúc rất thích hợp để dùng thiết lập mà chúng ta đã nhắc tới lúc trước, cụ thể là thiết lập tool choice. Hãy nhớ rằng theo mặc định, Claude sẽ tự quyết định xem có cần dùng tool hay không. Nhưng nếu muốn, ta có thể ép Claude phải dùng một tool cụ thể bằng cách thêm cấu hình tương tự như thế này vào các tham số request: đặt tool choice vào trong dictionary kèm theo tool name, rồi điền tên của tool cần gọi. Đây sẽ là tình huống lý tưởng để dùng tùy chọn này, vì chúng ta muốn bắt buộc Claude sử dụng đúng tool đã cung cấp. Để hỗ trợ tùy chọn này, tôi đã chỉnh sửa sẵn một chút trong hàm chat cho bạn. Để tôi chỉ cho bạn thấy tôi đã làm gì. Nếu cuộn lên xem phần cài đặt của hàm chat

> **EN [07:19]:** function, here it is right here. So I added in a new keyword argument of tool underscore choice. And by default, it is set to auto. Then down here, you will find some code that makes use of that argument. Now I would encourage you to read over this code closely. Essentially, the way it works is if you pass in a string of auto, it will set the appropriate auto option. If you pass in any, it will set the any option. And if you pass in as tool choice right here, the name of a specific tool, it will go to this style of input right here. So it will automatically make this little dictionary and put in your provided tool name as the name. So in short, to make use of this thing, let me show you how. Back down here at the very bottom chat call that we just added in, I'm going to put in a tool choice. And I'm going to set that to our article details tool.

**VI [07:19]:** thì nó nằm ngay đây. Tôi đã thêm một keyword argument mới là tool_choice, với giá trị mặc định được đặt là auto. Xuống dưới một chút, bạn sẽ thấy đoạn code xử lý tham số đó. Tôi khuyến khích bạn đọc kỹ đoạn code này. Về cơ bản, cách hoạt động của nó là: nếu bạn truyền vào chuỗi auto, nó sẽ thiết lập tùy chọn auto tương ứng; nếu bạn truyền vào any, nó sẽ thiết lập tùy chọn any; còn nếu bạn truyền vào tool choice tên của một tool cụ thể, nó sẽ dùng kiểu đầu vào ngay đây, tức là tự động tạo một dictionary nhỏ và đưa tên tool bạn cung cấp vào làm giá trị name. Tóm lại, để sử dụng tính năng này, hãy xem cách làm nhé. Quay xuống lời gọi hàm chat ở cuối cùng mà chúng ta vừa thêm, tôi sẽ truyền vào tham số tool choice và gán nó bằng tool article details của chúng ta.

> **EN [08:11]:** All right, so let's test this out. I'm going to assign the result to this to JSON result. And print that thing out afterwards. I'll run this and let's see how we do. All right, very good. There is my JSON output. Now very quickly, if you saw a result of something like unknown or something like that, make sure that you ran the cell above that actually generates some text to use because result text might be empty if you just open up the notebook and you did not run that cell. So now we can take a look at this output right here. So we can see that we have an input to this tool that's going to be this JSON object that has the exact properties that we were looking for.

**VI [08:11]:** Được rồi, hãy chạy thử nhé. Tôi sẽ gán kết quả trả về cho biến JSON result rồi in nó ra. Chạy đoạn này và xem kết quả thế nào nào. Rất tốt, đây chính là đầu ra JSON của chúng ta. Lưu ý nhanh một chút: nếu bạn thấy kết quả kiểu như unknown hay tương tự, hãy kiểm tra lại xem bạn đã chạy cell phía trên để tạo văn bản chưa nhé, vì biến result text có thể bị rỗng nếu bạn mới mở notebook lên mà chưa chạy cell đó. Bây giờ chúng ta cùng xem kỹ kết quả đầu ra ngay đây. Có thể thấy phần input truyền vào tool chính là một đối tượng JSON chứa đầy đủ các thuộc tính đúng như những gì chúng ta đang tìm kiếm.

> **EN [08:51]:** It has the author of the article, the title, and then a list of mentioned topics. And that's the entire process. So once we have this input right here, really, for us , its output, so to speak,

**VI [08:51]:** Nó có tên tác giả bài viết, tiêu đề và danh sách các chủ đề được đề cập. Và đó là toàn bộ quy trình. Vậy nên một khi đã có phần input này trong tay — thực chất với chúng ta thì có thể xem đó là output,
