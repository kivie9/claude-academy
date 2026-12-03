# 6.4 — Tool schemas
**Tiêu đề (VI):** Tool schema
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287753
- **Bản tiếng Anh nguyên gốc:** [`04-tool-schemas.en.md`](./04-tool-schemas.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:01

**VI:** 00:01

> **EN:**
> 04:39

**VI:** 04:39

> **EN:**
> After writing your tool function, the next step is creating a JSON schema that tells Claude what arguments your function expects and how to use it. This schema acts as documentation that Claude reads to understand when and how to call your tools.

**VI:** Sau khi viết xong hàm cho tool, bước tiếp theo là tạo một JSON schema để cho Claude biết hàm của bạn nhận những tham số nào và cách sử dụng nó ra sao. Schema này đóng vai trò như tài liệu hướng dẫn để Claude đọc và hiểu khi nào cũng như cách gọi các tool của bạn.

## Understanding JSON Schema
## Tìm hiểu về JSON Schema

> **EN:**
> JSON Schema isn't specific to AI or tool calling - it's a widely-used data validation specification that's been around for years. The AI community adopted it because it's a convenient way to describe function parameters and validate data.

**VI:** JSON Schema không phải là thứ dành riêng cho AI hay việc gọi tool — đây là một đặc tả xác thực dữ liệu được sử dụng rộng rãi và đã tồn tại từ nhiều năm nay. Cộng đồng AI áp dụng nó vì đây là cách thuận tiện để mô tả các tham số của hàm và xác thực dữ liệu.

> **EN:**
> The complete tool specification has three main parts:

**VI:** Một đặc tả tool hoàn chỉnh gồm ba phần chính:

> **EN:**
> - name - A clear, descriptive name for your tool (like "get_weather")

**VI:** - name - Tên rõ ràng, mang tính mô tả cho tool của bạn (chẳng hạn như "get_weather")

> **EN:**
> - description - What the tool does, when to use it, and what it returns

**VI:** - description - Mô tả chức năng của tool, thời điểm sử dụng và dữ liệu mà nó trả về

> **EN:**
> - input_schema - The actual JSON schema describing the function's arguments

**VI:** - input_schema - Phần JSON schema thực tế mô tả các tham số của hàm

## Writing Effective Descriptions
## Viết mô tả hiệu quả

> **EN:**
> Your tool description is crucial for helping Claude understand when to use your function. Best practices include:

**VI:** Phần mô tả tool đóng vai trò rất quan trọng giúp Claude hiểu khi nào nên dùng hàm của bạn. Các best practice (thực hành tốt nhất) bao gồm:

> **EN:**
> - Aim for 3-4 sentences explaining what the tool does

**VI:** - Viết khoảng 3-4 câu giải thích tool này làm gì

> **EN:**
> - Describe when Claude should use it

**VI:** - Mô tả thời điểm Claude nên sử dụng tool

> **EN:**
> - Explain what kind of data it returns

**VI:** - Giải thích loại dữ liệu mà tool trả về

> **EN:**
> - Provide detailed descriptions for each argument

**VI:** - Cung cấp mô tả chi tiết cho từng tham số

## The Easy Way to Generate Schemas
## Cách đơn giản để tạo Schema

> **EN:**
> Instead of writing JSON schemas from scratch, you can use Claude itself to generate them. Here's the process:

**VI:** Thay vì tự viết JSON schema từ đầu, bạn có thể dùng chính Claude để tạo ra chúng. Quy trình thực hiện như sau:

> **EN:**
> - Copy your tool function code

**VI:** - Sao chép mã nguồn hàm tool của bạn

> **EN:**
> - Go to Claude and ask it to write a JSON schema for tool calling

**VI:** - Mở Claude và yêu cầu viết một JSON schema cho việc gọi tool

> **EN:**
> - Include the Anthropic documentation on tool use as context

**VI:** - Đưa tài liệu về tool use của Anthropic vào làm ngữ cảnh

> **EN:**
> - Let Claude generate a properly formatted schema following best practices

**VI:** - Để Claude tạo ra một schema đúng định dạng và tuân theo các best practice

> **EN:**
> The prompt should be something like: "Write a valid JSON schema spec for the purposes of tool calling for this function. Follow the best practices listed in the attached documentation."

**VI:** Prompt nên có nội dung tương tự như sau: "Hãy viết một đặc tả JSON schema hợp lệ phục vụ cho việc gọi tool đối với hàm này. Tuân theo các best practice được nêu trong tài liệu đính kèm."

## Implementing the Schema in Code
## Triển khai Schema trong mã nguồn

> **EN:**
> Once Claude generates your schema, copy it into your code file. Here's a good naming pattern to follow:

**VI:** Khi Claude đã tạo xong schema, hãy sao chép nó vào tệp mã nguồn của bạn. Dưới đây là một quy ước đặt tên tốt mà bạn nên áp dụng:

```
def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
if not date_format:
raise ValueError("date_format cannot be empty")
return datetime.now().strftime(date_format)

get_current_datetime_schema = {
"name": "get_current_datetime",
"description": "Returns the current date and time formatted according to the specified format",
"input_schema": {
"type": "object",
"properties": {
"date_format": {
"type": "string",
"description": "A string specifying the format of the returned datetime. Uses Python's strftime format codes.",
"default": "%Y-%m-%d %H:%M:%S"
}
},
"required": []
}
}
```

> **EN:**
> Use the pattern of `function_name` followed by `function_name_schema` to keep your schemas organized and easy to match with their corresponding functions.

**VI:** Hãy sử dụng quy ước `function_name` đi kèm với `function_name_schema` để giữ cho các schema được sắp xếp gọn gàng và dễ đối chiếu với hàm tương ứng.

## Adding Type Safety
## Bổ sung Type Safety

> **EN:**
> For better type checking, import and use the `ToolParam` type from the Anthropic library:

**VI:** Để kiểm tra kiểu dữ liệu (type checking) tốt hơn, hãy import và sử dụng kiểu `ToolParam` từ thư viện Anthropic:

```
from anthropic.types import ToolParam

get_current_datetime_schema = ToolParam({
"name": "get_current_datetime",
"description": "Returns the current date and time formatted according to the specified format",
# ... rest of schema
})
```

> **EN:**
> While not strictly necessary for functionality, this prevents type errors when you use the schema with Claude's API and makes your code more robust.

**VI:** Dù không bắt buộc phải có để code chạy được, việc này giúp ngăn ngừa lỗi kiểu dữ liệu khi bạn dùng schema với API của Claude và giúp mã nguồn của bạn chặt chẽ hơn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we've got our tool function put together, we are going to move on to step two, which is where we are going to write out a JSON schema. We are going to eventually send all this configuration off to Claude. Claude is going to use it to understand the different tool functions that are available and the different arguments that must be provided to these tool functions as well. The first thing I want you to understand here is exactly what JSON schema is all about. So this entire object you see on the right-hand side, this is not technically a JSON schema per se. Instead, at the very top, there is a name and a description. I'll tell you what those are about in just a little bit. Underneath that, there is a key of input schema. And then assigned to that is that dictionary right there. What I've now highlighted, that is technically what a JSON schema is. So again, let me give you a little bit more background. The idea of JSON schema is not specifically tied to language models or tool calling or anything like that. JSON schema is a data validation specification. So it is a set of rules that can be used to validate any kind of JSON data. So again, it is not specifically tied to language models or tools or anything like that.

**VI [00:00]:** Sau khi đã hoàn thiện hàm tool, chúng ta sẽ chuyển sang bước thứ hai: viết một JSON schema. Cuối cùng, chúng ta sẽ gửi toàn bộ cấu hình này cho Claude. Claude sẽ dựa vào đó để hiểu các hàm tool hiện có cũng như những tham số cần truyền vào các hàm này. Điều đầu tiên tôi muốn bạn nắm rõ là bản chất của JSON schema. Toàn bộ đối tượng mà bạn thấy ở phía bên phải thực ra chưa hẳn chỉ là một JSON schema thuần túy. Thay vào đó, ở trên cùng có phần tên (`name`) và phần mô tả (`description`). Tôi sẽ giải thích về hai phần này ngay sau đây. Bên dưới đó có một khóa là `input_schema`, và gán cho khóa đó chính là dictionary kia. Phần mà tôi vừa bôi đen đó mới thực sự là JSON schema theo đúng nghĩa kỹ thuật. Để tôi cung cấp thêm một chút bối cảnh: ý tưởng về JSON schema không gắn riêng với các mô hình ngôn ngữ hay việc gọi tool gì cả. JSON schema là một đặc tả dùng để xác thực dữ liệu — tức là một bộ quy tắc có thể dùng để kiểm tra tính hợp lệ của bất kỳ dữ liệu JSON nào, chứ không dành riêng cho mô hình ngôn ngữ hay tool.

> **EN [01:03]:** The language model community decided at some point in time that JSON schema is just a really convenient way of wiring up and handling tool calls. This is a widely understood technology that has been around for many, many years. Now, at this point, I still haven't really explained what the JSON schema spec is all about. So, in total, this thing is used to inform its Claude about the different tools that are available to it. We are going to provide a name for the tool, so in this case it might be GetWeather, and then a description for the tool. This description is meant to tell Claude what the tool does, when to use it, and what kind of data it is going to return. Best practice is to make sure you have a description around three to four sentences long. So even though right here I'm showing only retrieved current weather, in reality, I would definitely want to have a much longer description than this. Then, under this input schema key is going to be the actual JSON schema spec. This is going to describe the different arguments that should be passed into our function. So in this example back over here, if I had a git weather function that received just a location, I would put in input schema with location right here, it needs to be a string, and here's a description of the purpose

**VI [01:03]:** Đến một thời điểm nào đó, cộng đồng phát triển mô hình ngôn ngữ nhận thấy rằng JSON schema là một cách cực kỳ thuận tiện để kết nối và xử lý các tool call. Đây là một công nghệ phổ biến đã tồn tại từ rất nhiều năm. Hiện tại tôi vẫn chưa giải thích chi tiết đặc tả JSON schema gồm những gì. Nhìn chung, toàn bộ cấu trúc này dùng để thông báo cho Claude biết những tool nào đang sẵn sàng để sử dụng. Chúng ta sẽ cung cấp tên cho tool — trong trường hợp này có thể là `get_weather` — rồi đến phần mô tả cho tool đó. Phần mô tả này nhằm cho Claude biết tool làm gì, khi nào nên dùng và loại dữ liệu mà nó sẽ trả về. Best practice là hãy viết phần mô tả dài khoảng ba đến bốn câu. Vì vậy, dù ở đây tôi chỉ hiển thị ngắn gọn là lấy thời tiết hiện tại, nhưng trong thực tế tôi chắc chắn sẽ muốn viết mô tả dài và chi tiết hơn thế nhiều. Tiếp theo, bên dưới khóa `input_schema` sẽ là phần đặc tả JSON schema thực sự. Phần này mô tả các tham số cần truyền vào hàm của chúng ta. Chẳng hạn trong ví dụ bên này, nếu tôi có một hàm `get_weather` chỉ nhận một tham số là địa điểm (`location`), tôi sẽ đưa `location` vào trong `input_schema`, chỉ định kiểu của nó phải là chuỗi (`string`), kèm theo phần mô tả mục đích

> **EN [02:08]:** of that argument. Again, we would want this description of the argument to also be about three to four sentences long, and help Claude understand exactly what this argument controls and how it affects the overall function call. Now, like I mentioned, it might be a little bit intimidating to think that you have to write out all this configuration on your own. Luckily, I've got a trick that is going to help you write out a almost perfect JSON schema spec for every tool you ever put together. So let me show you the trick. First, I'm going to go back over to my editor and I'm going to find our tool function. So for us, it is the get current date time function. I'm then going to take this over to a Claude window. So I'm at Claude.ai here. I'm going to write out a very simple prompt. I'm going to ask Claude to write a valid JSON schema spec for the purposes of tool calling for this function.

**VI [02:08]:** của tham số đó. Tương tự, chúng ta cũng muốn phần mô tả cho tham số này dài khoảng ba đến bốn câu, giúp Claude hiểu chính xác tham số này kiểm soát điều gì và ảnh hưởng ra sao đến toàn bộ lệnh gọi hàm. Như tôi đã đề cập, có thể bạn sẽ thấy hơi ngại khi nghĩ đến việc phải tự tay viết toàn bộ cấu hình này. May mắn là tôi có một mẹo giúp bạn tạo ra một đặc tả JSON schema gần như hoàn hảo cho mọi tool mà bạn từng xây dựng. Hãy để tôi chỉ cho bạn mẹo đó. Đầu tiên, tôi quay lại trình soạn thảo code và tìm đến hàm tool của mình. Trong bài này, đó là hàm `get_current_date_time`. Sau đó tôi sẽ mang hàm này sang cửa sổ Claude — ở đây tôi đang mở Claude.ai. Tôi sẽ viết một prompt rất đơn giản, yêu cầu Claude viết một đặc tả JSON schema hợp lệ phục vụ cho việc gọi tool đối với hàm này.

> **EN [02:58]:** And then I will also ask Claude to Follow the best practices listed in the attached documentation. Then I'm going to go into put in my tool function, like so. And then here's the real trick. I'm going to go over to the Anthropic API documentation. In the User Guide section, there is a entire page on tool use with Claude. This entire page has a lot of different best practices, and examples of good tool descriptions and bad tool descriptions. So I'm going to just copy all the text here, go back over to my Claude window, paste it in as an attachment and run this. Claude is then going to respond with probably a very strong JSON schema spec. So I'm now going to copy this, take it back over to my editor, and I'm going to paste it in right underneath my existing get current date time function. So I'll say get current date time schema, like so. Now, as a little naming pattern that I like to use here, I'll give my tool function, whatever name I want, and then the schema to match up with it

**VI [02:58]:** Và sau đó tôi cũng sẽ yêu cầu Claude tuân theo các best practice được liệt kê trong tài liệu đính kèm. Tiếp theo, tôi dán hàm tool của mình vào như thế này. Và đây mới là bí quyết thực sự: tôi chuyển sang trang tài liệu API của Anthropic. Trong mục Hướng dẫn sử dụng (User Guide), có hẳn một trang về chủ đề sử dụng tool (tool use) với Claude. Toàn bộ trang này chứa rất nhiều best practice cùng các ví dụ về mô tả tool tốt và chưa tốt. Vì vậy, tôi chỉ việc sao chép toàn bộ nội dung văn bản ở đây, quay lại cửa sổ Claude, dán vào dưới dạng tệp đính kèm rồi chạy. Sau đó Claude sẽ phản hồi lại với một đặc tả JSON schema rất chất lượng. Giờ tôi sẽ sao chép kết quả này, mang trở lại trình soạn thảo và dán ngay bên dưới hàm `get_current_date_time` hiện có, đặt tên là `get_current_date_time_schema` như thế này. Có một quy ước đặt tên nhỏ mà tôi thích áp dụng ở đây: tôi đặt cho hàm tool bất kỳ cái tên nào tôi muốn, còn schema đi kèm với nó

> **EN [04:02]:** will be underscore schema. So the same name underscore schema. And it makes it a lot easier to keep track of my different schemas. There's one last thing I'm going to do. At the top of the cell, I'm going to add in an import from anthropic.types. I will import tool program. I'm going to take this tool param and wrap it around this entire dictionary. So I'll put in right here, tool param, opening parentheses, and then a closing parentheses down here at the bottom. Adding in this tool param thing is not strictly necessary. In other words, our code is still going to work without it, but it's going to prevent a type error later on when we eventually take this schema and make use of it.

**VI [04:02]:** sẽ có hậu tố `_schema` — tức là cùng tên hàm rồi thêm `_schema`. Cách này giúp theo dõi các schema khác nhau dễ dàng hơn rất nhiều. Còn một bước cuối cùng tôi sẽ làm: ở đầu cell code, tôi sẽ thêm một câu lệnh import từ `anthropic.types` để nhập `ToolParam`. Sau đó tôi lấy `ToolParam` này bọc lấy toàn bộ dictionary vừa rồi. Tôi đặt `ToolParam` ở đây, mở ngoặc đơn, rồi đóng ngoặc đơn ở phía dưới cùng. Việc thêm `ToolParam` này thực ra không bắt buộc — nói cách khác, code của chúng ta vẫn chạy bình thường nếu thiếu nó — nhưng nó sẽ giúp ngăn ngừa lỗi kiểu dữ liệu về sau khi chúng ta thực sự đem schema này ra sử dụng.
