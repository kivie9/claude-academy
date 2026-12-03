# 5.3 — JSON Schema for tools
**Tiêu đề (VI):** JSON Schema cho tool
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276758
- **Bản tiếng Anh nguyên gốc:** [`03-json-schema-for-tools.en.md`](./03-json-schema-for-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> After creating your tool function, the next step is writing a JSON schema to describe it. This schema tells Claude what arguments your function expects and how to use it properly. While the configuration might look intimidating at first, it's actually straightforward once you understand the process.

**VI:** Sau khi tạo hàm tool, bước tiếp theo là viết một JSON schema để mô tả nó. Schema này cho Claude biết hàm của bạn cần những tham số nào và cách sử dụng nó cho đúng. Dù phần cấu hình thoạt nhìn có vẻ hơi phức tạp, thực tế lại khá đơn giản một khi bạn đã hiểu rõ quy trình.

## Understanding JSON Schema
## Tìm hiểu về JSON Schema

> **EN:**
> JSON Schema isn't something invented just for AI tools - it's been around for years as a standard way to validate data. The schema has two main parts: the name and description at the top (which help Claude understand when to use the tool), and the actual schema that describes the function's arguments.

**VI:** JSON Schema không phải là thứ mới được phát minh chỉ dành riêng cho các AI tool — nó đã tồn tại nhiều năm như một chuẩn phổ biến để kiểm tra tính hợp lệ của dữ liệu. Schema gồm hai phần chính: tên và phần mô tả ở trên cùng (giúp Claude hiểu khi nào nên dùng tool), và phần schema thực sự mô tả các tham số của hàm.

> **EN:**
> The top section contains the tool's name and description, which helps Claude understand when to use it. The bottom section is the actual schema that describes your function's arguments in detail.

**VI:** Phần trên chứa tên và mô tả của tool, giúp Claude hiểu khi nào cần sử dụng nó. Phần dưới là schema thực sự mô tả chi tiết các tham số trong hàm của bạn.

## Creating a JSON Schema: Step-by-Step
## Tạo JSON Schema: Từng bước một

> **EN:**
> Here's the simplest way to create a JSON schema for any function:

**VI:** Dưới đây là cách đơn giản nhất để tạo JSON schema cho bất kỳ hàm nào:

### Step 1: Write a Dictionary with Sample Data
### Bước 1: Viết một dictionary với dữ liệu mẫu

> **EN:**
> Take your function and create a dictionary of all keyword arguments with sample data. For example, if you have a function like this:

**VI:** Lấy hàm của bạn và tạo một dictionary chứa toàn bộ các keyword argument kèm dữ liệu mẫu. Ví dụ, nếu bạn có một hàm như sau:

```
def process_data(ids, profile, primary_id, value):
pass
```

> **EN:**
> Create a dictionary with sample values:

**VI:** Tạo một dictionary với các giá trị mẫu:

### Step 2: Convert to JSON
### Bước 2: Chuyển đổi sang JSON

> **EN:**
> Convert your Python dictionary to proper JSON format. The main difference is changing Python's `True` to JSON's `true`.

**VI:** Chuyển đổi Python dictionary của bạn sang định dạng JSON chuẩn. Điểm khác biệt chính là đổi `True` trong Python thành `true` trong JSON.

### Step 3: Use an Online Converter
### Bước 3: Sử dụng công cụ chuyển đổi trực tuyến

> **EN:**
> Search for "JSON to JSON Schema converter" and use one of the many free online tools. Paste your JSON data and let it generate the schema automatically.

**VI:** Tìm kiếm "JSON to JSON Schema converter" và sử dụng một trong nhiều công cụ trực tuyến miễn phí. Dán dữ liệu JSON của bạn vào và để công cụ tự động tạo ra schema.

> **EN:**
> The tool will analyze your sample data and create a proper schema structure. Remove any `$schema` declarations from the output - you don't need them.

**VI:** Công cụ sẽ phân tích dữ liệu mẫu của bạn và tạo ra cấu trúc schema phù hợp. Hãy xóa mọi khai báo `$schema` khỏi kết quả đầu ra — bạn không cần dùng đến chúng.

### Step 4: Add Descriptions
### Bước 4: Thêm mô tả

> **EN:**
> The most important step is adding detailed descriptions to each property. These descriptions help Claude understand exactly what each argument does and how to use it.

**VI:** Bước quan trọng nhất là thêm phần mô tả chi tiết cho từng thuộc tính (property). Những mô tả này giúp Claude hiểu chính xác chức năng và cách sử dụng của từng tham số.

## Writing Good Descriptions
## Viết mô tả chất lượng

> **EN:**
> When writing descriptions for your tools and properties, follow these best practices:

**VI:** Khi viết mô tả cho tool và các thuộc tính, hãy tuân theo những nguyên tắc thực hành tốt nhất sau:

> **EN:**
> - Explain what the tool does, when to use it, and what it returns

**VI:** - Giải thích tool làm gì, khi nào nên sử dụng và dữ liệu trả về là gì

> **EN:**
> - Aim for 3-4 sentences in your tool description

**VI:** - Nên viết khoảng 3-4 câu cho phần mô tả tool

> **EN:**
> - Provide super detailed descriptions for each property

**VI:** - Cung cấp mô tả thật chi tiết cho từng thuộc tính

> **EN:**
> - If you're stuck, paste your function into Claude and ask it to write descriptions for you

**VI:** - Nếu gặp bí ý tưởng, bạn có thể dán hàm của mình vào Claude và nhờ Claude viết phần mô tả giúp

> **EN:**
> Here's an example of a well-described tool schema:

**VI:** Dưới đây là ví dụ về một tool schema được mô tả rõ ràng:

> **EN:**
> Notice how the description clearly explains what the weather tool does, when to use it, what data it returns, and provides specific examples of valid location formats.

**VI:** Hãy chú ý cách phần mô tả giải thích rõ ràng chức năng của weather tool, khi nào cần sử dụng, dữ liệu trả về là gì, đồng thời đưa ra các ví dụ cụ thể về định dạng vị trí hợp lệ.

## Putting It All Together
## Tổng kết lại

> **EN:**
> Your final JSON schema should look something like this structure, with the `toolSpec` containing the name, description, and `inputSchema` with the detailed argument specifications:

**VI:** JSON schema hoàn chỉnh của bạn sẽ có cấu trúc tương tự như thế này, với `toolSpec` chứa tên, mô tả và `inputSchema` chứa đặc tả chi tiết của các tham số:

> **EN:**
> The schema acts as a contract between your code and Claude, ensuring that when Claude decides to use your tool, it knows exactly what information to provide and in what format. This clear communication is what makes tool use reliable and effective.

**VI:** Schema đóng vai trò như một bản giao ước giữa mã nguồn của bạn và Claude, đảm bảo rằng khi Claude quyết định dùng tool của bạn, nó biết chính xác cần cung cấp thông tin gì và theo định dạng nào. Sự giao tiếp rõ ràng này chính là yếu tố giúp tool use hoạt động đáng tin cậy và hiệu quả.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Once we have created our tool function, we're going to move on to the next step, which is to write a JSON schema. This JSON schema is going to be used to describe our tool function, or more specifically, the arguments that the function expects to receive. Now , the JSON schema is going to eventually be sent in our request off to Claude, and it's going to help Claude understand how to make use of the function we just wrote. Now, I know that when you look at all this configuration on the right hand side, it looks really intimidating. And this probably is one of the most challenging aspects in general of tool use, because this just looks like a huge blob of configuration that you have to write out. So let me give you a couple of notes here to help you understand what this is really doing for us. The first thing to understand is that JSON schema is not just specific to tool use or LLMs. In other words, this was not something that was just invented yesterday, just to facilitate tool use. JSON schema has been around for a very long time. It is a general purpose technique for data validation. There are two main areas to this big configuration object that I want to draw your attention to. At the top, there's the name and the description.

**VI [00:00]:** Sau khi đã tạo xong hàm tool, chúng ta sẽ chuyển sang bước tiếp theo, đó là viết một JSON schema. JSON schema này sẽ được dùng để mô tả hàm tool của chúng ta, hay cụ thể hơn là các tham số mà hàm đó cần nhận vào. Cuối cùng, JSON schema này sẽ được gửi kèm trong request tới Claude, giúp Claude hiểu cách sử dụng hàm mà bạn vừa viết. Tôi biết khi bạn nhìn vào toàn bộ phần cấu hình ở bên phải, trông nó thực sự rất rối mắt. Và nói chung đây có lẽ là một trong những phần khó nhằn nhất của tool use, vì trông nó như một khối cấu hình khổng lồ mà bạn phải tự viết ra. Vậy nên để tôi chia sẻ vài lưu ý giúp bạn hiểu rõ thực chất cấu hình này đang làm gì cho chúng ta. Điều đầu tiên cần nắm là JSON schema không chỉ dành riêng cho tool use hay các mô hình LLM. Nói cách khác, đây không phải thứ mới được nghĩ ra ngày hôm qua chỉ để phục vụ cho tool use. JSON schema đã tồn tại từ rất lâu rồi. Nó là một kỹ thuật đa dụng để kiểm tra tính hợp lệ của dữ liệu. Trong object cấu hình lớn này, có hai vùng chính mà tôi muốn bạn chú ý. Ở trên cùng là tên và phần mô tả.

> **EN [01:04]:** We're going to come back to those in just a moment. For right now, I think the more confusing part is this JSON object right here. So I want to focus on this thing for just a little bit and make sure it's super clear how you put this thing together. The easiest way to understand this is to go through a example with a rather complex function. So let's imagine that we need to make one of these JSON schema specs for a function like this, process data. Now process data takes in four different arguments, ID is profile, primary ID and value. And based upon the example call, each one is going to take in a different type of data. So to turn this into a JSON schema that we can use back inside this larger structure, so basically whatever we want to put right here, here's exactly what we're going to do. I'm going to show you the simplest way of doing this.

**VI [01:04]:** Chúng ta sẽ quay lại hai phần đó chỉ trong giây lát. Ngay lúc này, tôi nghĩ phần dễ gây bối rối hơn chính là JSON object ngay tại đây. Vì vậy, tôi muốn tập trung vào phần này một chút để đảm bảo bạn hiểu thật rõ cách xây dựng nó. Cách dễ nhất để nắm được là đi qua một ví dụ với một hàm khá phức tạp. Hãy hình dung chúng ta cần tạo một đặc tả JSON schema cho một hàm như thế này: process data. Hàm process data nhận vào bốn tham số khác nhau: IDs, profile, primary ID và value. Và dựa trên lời gọi hàm mẫu, mỗi tham số sẽ nhận một kiểu dữ liệu khác nhau. Vậy để biến hàm này thành một JSON schema có thể đưa lại vào bên trong cấu trúc lớn hơn kia — tức là bất cứ thứ gì chúng ta muốn đặt vào ngay vị trí này — đây chính xác là những gì chúng ta sẽ làm. Tôi sẽ chỉ cho bạn cách đơn giản nhất để thực hiện.

> **EN [01:48]:** Step one, we're going to take our function and specifically the arguments. And we're going to write out a dictionary of all the keyword arguments with sample data for each one. So in this case, process data is going to take an ID's profile, primary ID and value. So I want to make a dictionary with exactly those keys. And I will provide some expected sample data for each of those different arguments. So IDs would presumably be listed numbers. I have a dictionary here, a string and a number. In step two, we're going to take that dictionary and convert it to JSON. Now I know it already looks like JSON, but there's one very important distinction. This is a capital T true, which is used in Python and JSON, it would be a lowercase T. So that's really the only conversion step you have to do, but it is important for the next step. So in step three, go off to Google, I'm not kidding here, go off to Google and search for JSON to JSON schema converter. There's a ton of different tools out there like this.

**VI [01:48]:** Bước một, chúng ta lấy hàm của mình, cụ thể là các tham số của nó, rồi viết ra một dictionary gồm tất cả các keyword argument kèm dữ liệu mẫu cho từng tham số. Trong trường hợp này, process data nhận vào IDs, profile, primary ID và value. Vì vậy, tôi sẽ tạo một dictionary với chính xác các key đó, và cung cấp dữ liệu mẫu dự kiến cho từng tham số khác nhau. Chẳng hạn IDs có thể là một danh sách các số; ở đây tôi có một dictionary, một chuỗi ký tự và một số. Ở bước hai, chúng ta lấy dictionary đó và chuyển đổi sang JSON. Tôi biết nhìn nó đã giống JSON sẵn rồi, nhưng có một điểm khác biệt rất quan trọng: đây là chữ True viết hoa chữ T vốn được dùng trong Python, còn trong JSON thì phải viết thường chữ t. Đó thực sự là bước chuyển đổi duy nhất bạn cần làm, nhưng nó rất quan trọng cho bước tiếp theo. Sang bước ba, bạn hãy lên Google — tôi không đùa đâu — lên Google và tìm kiếm "JSON to JSON schema converter". Có rất nhiều công cụ như thế trên mạng.

> **EN [02:48]:** These different tools allow you to paste in some JSON data. And based upon the values in that data, it will automatically generate a schema for you. So I'm going to paste in that dictionary that we just created and turned into JSON. Then I'm going to convert this thing. And now I've got exactly what I need to put into my tool schema. So this is the exact object I would want to use right here with one exception, we do not need that dollar sign schema statement. So I would delete that right there. Finally, step four, we're going to take that output, and we're going to add a description to each property. So inside of this properties object right here, I 've got a property of ID, primary ID, and the other two that I'm just not listing on this particular diagram.

**VI [02:48]:** Những công cụ khác nhau này cho phép bạn dán một đoạn dữ liệu JSON vào. Và dựa trên các giá trị trong dữ liệu đó, công cụ sẽ tự động tạo ra một schema cho bạn. Vậy nên tôi sẽ dán cái dictionary mà chúng ta vừa tạo và chuyển sang JSON đó vào, rồi bấm chuyển đổi. Và giờ tôi đã có chính xác thứ mình cần để đưa vào tool schema. Đây chính là object tôi muốn dùng ngay tại đây, chỉ có một ngoại lệ là chúng ta không cần dòng khai báo `$schema` kia, nên tôi sẽ xóa nó đi. Cuối cùng, bước bốn, chúng ta lấy kết quả đầu ra đó và thêm phần mô tả cho từng thuộc tính. Bên trong object properties ngay tại đây, tôi có thuộc tính ID, primary ID và hai thuộc tính còn lại mà tôi tạm không liệt kê trên sơ đồ này.

> **EN [03:30]:** For each of these, I'm going to add in a description to describe exactly what this property or this argument into the function is supposed to do. So for example, if we go back to the example of the get weather spec that I had over here, you'll notice that the JSON schema, which is that section right there, the function get weather is expected to receive a location argument. It has to be a string. And then we provide a very descriptive or very detailed description of exactly what this argument does, and exactly how it fits into the overall tool use. When you are writing out these individual property descriptions, and the overall description for the tool itself, there's a couple of best practices that you really should follow. First, in the overall tool description at the very top, be sure to explain exactly what the tool does, when Claude should use it, and what kind of data it returns. We want our tool descriptions to be three to four sentences long, ideally. If you can't think of enough text to write out, remember, you can always just take your function. So for example,

**VI [03:30]:** Với mỗi thuộc tính này, tôi sẽ thêm một phần mô tả để giải thích chính xác thuộc tính hoặc tham số truyền vào hàm này dùng để làm gì. Chẳng hạn, nếu quay lại ví dụ về đặc tả get weather ở bên đây, bạn sẽ thấy phần JSON schema — chính là đoạn ngay đó — cho biết hàm get weather cần nhận vào một tham số location, và kiểu dữ liệu bắt buộc phải là chuỗi ký tự. Sau đó chúng ta cung cấp một mô tả rất rõ ràng và chi tiết về chức năng chính xác của tham số này, cũng như cách nó khớp với quy trình tool use tổng thể. Khi bạn viết các mô tả cho từng thuộc tính riêng lẻ và phần mô tả tổng quan cho chính tool đó, có một vài nguyên tắc thực hành tốt nhất bạn rất nên tuân theo. Đầu tiên, trong phần mô tả tổng quan của tool ở trên cùng, hãy đảm bảo giải thích rõ tool làm gì, khi nào Claude nên sử dụng nó và nó trả về loại dữ liệu nào. Lý tưởng nhất là phần mô tả tool nên dài khoảng ba đến bốn câu. Nếu bạn không nghĩ ra đủ nội dung để viết, hãy nhớ rằng bạn luôn có thể lấy chính hàm của mình. Ví dụ,

> **EN [04:31]:** this right here, copy paste it directly into Claude, and ask it to write out a description for each the arguments to the function for you. Now, if you want to, go ahead and try to write out your own JSON schema for the get current date time function. If you don't want to put this together, that's totally fine. I've already written out a schema for you in the cell right above. So if you expand that one and scroll down a little bit, you will see that there is a get current date time schema. And if you want to take a look at it to get a better idea of how I structure this thing and the description of the overall tool, and some of the different arguments. All right, so that is our second step. We wrote out a JSON schema. So now the next thing we need to do is call Claude and include the schema with it. So Claude understands that this tool is available for use.

**VI [04:31]:** phần này ở đây, sao chép và dán trực tiếp vào Claude, rồi yêu cầu Claude viết mô tả cho từng tham số của hàm giúp bạn. Bây giờ, nếu muốn, bạn hãy thử tự viết JSON schema của riêng mình cho hàm get current date time. Nếu bạn không muốn tự viết phần này thì cũng hoàn toàn không sao. Tôi đã viết sẵn một schema cho bạn ở cell ngay phía trên rồi. Vì vậy, nếu bạn mở rộng cell đó và cuộn xuống một chút, bạn sẽ thấy có một schema get current date time. Bạn có thể xem qua để hình dung rõ hơn cách tôi cấu trúc schema này, phần mô tả tổng thể của tool, cũng như một số tham số khác nhau. Được rồi, vậy đó là bước thứ hai của chúng ta. Chúng ta đã viết xong một JSON schema. Vậy việc tiếp theo chúng ta cần làm là gọi Claude và gửi kèm schema đó, để Claude hiểu rằng tool này có sẵn để sử dụng.
