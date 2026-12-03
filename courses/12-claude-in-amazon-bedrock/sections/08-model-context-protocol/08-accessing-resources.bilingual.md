# 8.8 — Accessing resources
**Tiêu đề (VI):** Truy cập resources
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276797
- **Bản tiếng Anh nguyên gốc:** [`08-accessing-resources.en.md`](./08-accessing-resources.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP allow your server to expose data that can be directly included in prompts, rather than requiring tool calls to access information. This creates a more efficient way to provide context to AI models like Claude.

**VI:** Resources trong MCP cho phép server của bạn cung cấp dữ liệu để đưa trực tiếp vào các prompt, thay vì phải dùng tool call mới truy cập được thông tin. Điều này tạo ra một cách hiệu quả hơn để cung cấp ngữ cảnh cho các mô hình AI như Claude.

## Understanding the Resource Flow
## Hiểu về luồng xử lý Resource

> **EN:**
> When a user types something like "What's in the @..." in your application, the system needs to fetch a list of available resources for autocomplete. The MCP client sends a ReadResourceRequest to the server, which responds with a list of document names that can be referenced.

**VI:** Khi người dùng nhập nội dung như "What's in the @..." vào ứng dụng của bạn, hệ thống cần lấy danh sách các resource khả dụng để phục vụ tính năng tự động hoàn thành (autocomplete). MCP client sẽ gửi một ReadResourceRequest tới server, và server sẽ phản hồi bằng danh sách tên các tài liệu có thể tham chiếu.

## Implementing Resource Reading
## Triển khai chức năng đọc resource

> **EN:**
> The core functionality happens in the `read_resource` method of your MCP client. This method takes a URI parameter that identifies which resource to fetch from the server.

**VI:** Chức năng cốt lõi nằm trong phương thức `read_resource` của MCP client. Phương thức này nhận một tham số URI để xác định resource nào cần lấy từ server.

> **EN:**
> First, add the necessary imports to handle JSON parsing and URL validation:

**VI:** Đầu tiên, hãy thêm các lệnh import cần thiết để xử lý phân tích cú pháp JSON và kiểm tra tính hợp lệ của URL:

```
import json
from pydantic import AnyUrl
```

> **EN:**
> The main implementation makes a request to the MCP server and processes the response:

**VI:** Phần triển khai chính sẽ gửi yêu cầu tới MCP server và xử lý phản hồi:

```
async def read_resource(self, uri: str) -> Any:
    result = await self.session().read_resource(AnyUrl(uri))
    resource = result.contents[0]
```

## Handling Different Content Types
## Xử lý các loại nội dung khác nhau

> **EN:**
> Resources can return different types of content, so you need to check the MIME type to handle the response appropriately:

**VI:** Các resource có thể trả về nhiều loại nội dung khác nhau, vì vậy bạn cần kiểm tra MIME type để xử lý phản hồi cho phù hợp:

```
if isinstance(resource, types.TextResourceContents):
    if resource.mimeType == "application/json":
        return json.loads(resource.text)

return resource.text
```

> **EN:**
> This approach ensures that JSON resources are properly parsed, while plain text resources are returned as-is.

**VI:** Cách tiếp cận này đảm bảo các resource dạng JSON được phân tích đúng cách, trong khi các resource dạng văn bản thuần (plain text) được trả về nguyên trạng.

## Testing the Implementation
## Kiểm thử phần triển khai

> **EN:**
> Once implemented, you can test the resource functionality by running your CLI application. When you type "@" followed by a resource name, the system will:

**VI:** Sau khi triển khai xong, bạn có thể kiểm thử tính năng resource bằng cách chạy ứng dụng CLI của mình. Khi bạn nhập "@" theo sau bởi tên một resource, hệ thống sẽ:

> **EN:**
> - Show available resources in an autocomplete list

**VI:** - Hiển thị các resource khả dụng trong danh sách tự động hoàn thành (autocomplete)

> **EN:**
> - Allow you to select a resource using arrow keys and space

**VI:** - Cho phép bạn chọn resource bằng các phím mũi tên và phím Space

> **EN:**
> - Include the resource content directly in the prompt sent to Claude

**VI:** - Đưa trực tiếp nội dung resource vào trong prompt gửi cho Claude

> **EN:**
> This means Claude receives the document content immediately without needing to make additional tool calls, making the interaction much more efficient.

**VI:** Điều này có nghĩa là Claude nhận được nội dung tài liệu ngay lập tức mà không cần thực hiện thêm tool call nào, giúp quá trình tương tác hiệu quả hơn nhiều.

## Key Benefits
## Những lợi ích chính

> **EN:**
> Resources provide several advantages over tools for accessing static information:

**VI:** Resources mang lại một số lợi thế so với tools khi truy cập thông tin tĩnh:

> **EN:**
> - Content is included directly in prompts, reducing latency

**VI:** - Nội dung được đưa trực tiếp vào prompt, giúp giảm độ trễ

> **EN:**
> - No additional API calls needed during conversation

**VI:** - Không cần thực hiện thêm các lời gọi API trong suốt cuộc hội thoại

> **EN:**
> - Better user experience with autocomplete functionality

**VI:** - Trải nghiệm người dùng tốt hơn với tính năng tự động hoàn thành (autocomplete)

> **EN:**
> - Cleaner separation between static data and dynamic operations

**VI:** - Phân tách rõ ràng hơn giữa dữ liệu tĩnh và các thao tác động

> **EN:**
> Resources work best for relatively static information that you want to make easily accessible to AI models, such as documentation, reports, or reference materials.

**VI:** Resources hoạt động tốt nhất với những thông tin tương đối tĩnh mà bạn muốn các mô hình AI dễ dàng truy cập, chẳng hạn như tài liệu kỹ thuật, báo cáo hoặc tài liệu tham khảo.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We have defined two separate resources inside of our mcp server. So now our client needs the ability to request these resources. To do so, we're going to add in a single function inside of our mcp client. And remember, this mcp client is going to have some functionality that we're putting together that is going to be used by the rest of our application. And I've already put together that code already. So somewhere else inside this project, something is going to try to make use of this function that we're about to add into the mcp client. To get started, I'm going to open up the mcp client file again. I'm going to scroll down and find read resource right here. So our goal inside of here is to read a particular resource by making a request off to our mcp server, and then parse the contents that come back, depending upon its mine type, and then just return whatever data we get.

**VI [00:00]:** Chúng ta đã định nghĩa hai resource riêng biệt bên trong MCP server của mình. Bây giờ, client của chúng ta cần có khả năng yêu cầu các resource này. Để làm được điều đó, chúng ta sẽ thêm một hàm duy nhất vào bên trong MCP client. Và hãy nhớ rằng, MCP client này sẽ chứa một số chức năng mà chúng ta đang lắp ghép để phần còn lại của ứng dụng sử dụng. Tôi cũng đã chuẩn bị sẵn phần mã đó rồi. Vì vậy, ở một nơi khác trong dự án này, một thành phần sẽ gọi tới hàm mà chúng ta sắp thêm vào MCP client. Để bắt đầu, tôi sẽ mở lại tệp MCP client. Tôi sẽ cuộn xuống và tìm hàm read_resource ngay tại đây. Mục tiêu của chúng ta bên trong hàm này là đọc một resource cụ thể bằng cách gửi yêu cầu tới MCP server, sau đó phân tích nội dung trả về dựa trên MIME type của nó, rồi trả về dữ liệu thu được.

> **EN [00:49]:** So you'll notice that a argument to it is the URI. This is going to be the URI of the resource that we want to fetch from the server. In order to make request, just to get all of our types nicely, we're going to add two imports at the very top of the file. I'm going to add in an import for the JSON module and from pydantic, I will import AnyUrl. Then I'll go back down to our read resource function. I'm going to clear out the comment in the return statement. Then I'll get a result from calling await self session, I want to read resource.

**VI [00:49]:** Bạn sẽ thấy một tham số truyền vào là URI. Đây chính là URI của resource mà chúng ta muốn lấy từ server. Để thực hiện yêu cầu và đảm bảo mọi kiểu dữ liệu được khai báo chuẩn xác, chúng ta sẽ thêm hai lệnh import ở ngay đầu tệp. Tôi sẽ thêm lệnh import cho mô-đun json và từ pydantic, tôi sẽ import AnyUrl. Sau đó, tôi quay xuống hàm read_resource. Tôi sẽ xóa dòng chú thích trong câu lệnh return. Tiếp theo, tôi sẽ lấy kết quả bằng cách gọi await self.session.read_resource.

> **EN [01:27]:** And then again, this is really just to get the types to work out. We're going to put in a AnyUrl with the input URI. Then I'm going to take from that result, response or to excuse me, result contents at zero. And I want to make this clear right here why we were adding this in. So just a moment ago inside of our inspector, we saw the response we get back. So this is essentially that result variable. Result has a contents list and there's going to be a list of elements inside there. We really only care about the very first one. So I want to get the first dictionary. I want to access the type property and the mine type.

**VI [01:27]:** Và một lần nữa, bước này thực chất chỉ để khớp kiểu dữ liệu. Chúng ta sẽ truyền vào một AnyUrl với URI đầu vào. Sau đó, tôi sẽ lấy từ kết quả đó, tức là result.contents ở vị trí số 0. Tôi muốn làm rõ ngay tại đây lý do chúng ta thêm dòng này. Ngay lúc nãy bên trong inspector, chúng ta đã thấy phản hồi trả về. Về cơ bản, đó chính là biến result này. Result có một danh sách contents chứa các phần tử bên trong. Chúng ta thực sự chỉ quan tâm đến phần tử đầu tiên. Vì vậy, tôi muốn lấy dictionary đầu tiên đó và truy cập vào thuộc tính type cũng như MIME type.

> **EN [02:06]:** I want specifically the mine type because it's going to help me understand what kind of data we got back. If it is JSON, then I want to make sure I parse the text as JSON and return that result. So let me show you how we're going to do that. I'm going to add in a if is instance of resource types, text, resource contents. And inside there, if resource, mine type is equal to application JSON . So this is our hint in use. If the server told us that it's giving us back some JSON, we need to make sure that we parse the text content as JSON.

**VI [02:06]:** Tôi đặc biệt cần MIME type vì nó sẽ giúp tôi biết được loại dữ liệu nào được trả về. Nếu đó là JSON, tôi muốn đảm bảo mình phân tích phần văn bản dưới dạng JSON và trả về kết quả đó. Để tôi chỉ cho bạn cách chúng ta thực hiện điều này. Tôi sẽ thêm một câu lệnh kiểm tra if isinstance của resource với kiểu TextResourceContents. Và bên trong đó, nếu MIME type của resource bằng application/json. Đây chính là gợi ý được sử dụng. Nếu server báo cho chúng ta biết nó đang trả về dữ liệu JSON, chúng ta cần đảm bảo phân tích nội dung văn bản đó dưới dạng JSON.

> **EN [02:45]:** So I will return in that case a JSON loads of resource dot text. And then otherwise, if we don't fall into that if statement and return early, I want to just return resource dot text. So in this scenario would be returning the text as just plain text. We're not parsing anything. So this would really be the case in which we get back the contents of a single document. All right. So that should really be it. We've got our read resource put together. Now, again, I want to remind you, I know I've said this several times , but I just want to remind you because I think it might be a little bit unclear. The code that we're writing inside of the MCP client is being used from several other places inside of this code base.

**VI [02:45]:** Vì vậy, trong trường hợp đó tôi sẽ trả về json.loads của resource.text. Còn nếu không, nếu chúng ta không rơi vào câu lệnh if đó để trả về sớm, tôi chỉ muốn trả về resource.text. Như vậy, trong kịch bản này, hàm sẽ trả về văn bản dưới dạng plain text thông thường mà không phân tích gì cả. Đây thực sự sẽ là trường hợp chúng ta nhận lại nội dung của một tài liệu đơn lẻ. Được rồi, về cơ bản là xong. Chúng ta đã hoàn thành hàm read_resource. Bây giờ, tôi muốn nhắc lại một lần nữa — tôi biết mình đã nói điều này vài lần rồi, nhưng tôi vẫn muốn nhắc lại vì tôi nghĩ có thể hơi khó hình dung: đoạn mã mà chúng ta đang viết bên trong MCP client được sử dụng từ nhiều nơi khác nhau trong codebase này.

> **EN [03:25]:** So somewhere else in this code base, we're going to be calling that function that we just put together to get the list of document names and then eventually get the contents of a document to put into a prompt. So at this point, everything should essentially work because the rest of the work has already been done for us. So with that in mind, let's go back over to our terminal and we're going to test out our CLI application again and see if this mention feature works. Okay. So back over here, I'll do a uv run main dot pi. And now I should be able to say something like what's in the at. And there we go. I see my list of resources and I can use the arrow key to scroll through.

**VI [03:25]:** Vì vậy, ở một nơi khác trong codebase này, chúng ta sẽ gọi hàm vừa tạo để lấy danh sách tên tài liệu và sau đó lấy nội dung của một tài liệu để đưa vào prompt. Đến lúc này, về cơ bản mọi thứ đều sẽ hoạt động vì phần công việc còn lại đã được làm sẵn cho chúng ta rồi. Với suy nghĩ đó, hãy quay lại terminal và kiểm thử lại ứng dụng CLI để xem tính năng gắn thẻ (mention) này có hoạt động không. Được rồi, quay lại đây, tôi sẽ chạy lệnh uv run main.py. Và bây giờ tôi có thể nhập nội dung đại loại như "what's in the @". Và đây rồi, tôi thấy danh sách các resource của mình và có thể dùng phím mũi tên để cuộn qua.

> **EN [04:02]:** Once I am at a resource I like, I'll just hit space and we'll insert that resource. So what's in the report dot PDF document and now I can tell you that everything is working as expected here. In other words, the contents of this document is being sent off to Claude inside of prompt. So if I submit this, I should see an immediate response and it's going to tell me what is inside of report PDF. So this time around, Claude did not have to use a tool to read the contents of the document. All right. So that is resources. Again, we make use of resources to expose some amount of information from our MCP server.

**VI [04:02]:** Khi đã chọn đến resource mình muốn, tôi chỉ cần nhấn phím Space và nó sẽ chèn resource đó vào. Ví dụ như "what's in the report.pdf" và giờ tôi có thể khẳng định với bạn rằng mọi thứ đang hoạt động đúng như mong đợi. Nói cách khác, nội dung của tài liệu này đang được gửi tới Claude ngay bên trong prompt. Vì vậy, nếu tôi gửi yêu cầu này đi, tôi sẽ nhận được phản hồi ngay lập tức cho biết bên trong tệp report.pdf có gì. Lần này, Claude không cần phải sử dụng tool nào để đọc nội dung tài liệu nữa. Được rồi, đó chính là resources. Một lần nữa, chúng ta sử dụng resources để cung cấp một lượng thông tin nhất định từ MCP server của mình.
