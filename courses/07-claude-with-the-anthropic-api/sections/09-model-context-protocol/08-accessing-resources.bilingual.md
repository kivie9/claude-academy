# 9.8 — Accessing resources
**Tiêu đề (VI):** Truy cập resources
- **Khóa học:** Building with the Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287783
- **Bản tiếng Anh nguyên gốc:** [`08-accessing-resources.en.md`](./08-accessing-resources.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP allow your server to expose data that can be directly included in prompts, rather than requiring tool calls to access information. This creates a more efficient way to provide context to AI models like Claude.

**VI:** Resources trong MCP cho phép server của bạn cung cấp dữ liệu để đưa trực tiếp vào các prompt, thay vì phải dùng tool call mới truy cập được thông tin. Điều này tạo ra một cách hiệu quả hơn để cung cấp ngữ cảnh cho các mô hình AI như Claude.

## Understanding Resource Requests
## Tìm hiểu về yêu cầu Resource

> **EN:**
> When you've defined resources on your MCP server, your client needs a way to request and use them. The client acts as a bridge between your application and the MCP server, handling the communication and data parsing automatically.

**VI:** Sau khi đã định nghĩa các resource trên MCP server, client của bạn cần có cách để yêu cầu và sử dụng chúng. Client đóng vai trò cầu nối giữa ứng dụng của bạn và MCP server, tự động xử lý việc giao tiếp và phân tích cú pháp (parse) dữ liệu.

> **EN:**
> The flow is straightforward: when a user wants to reference a document (like typing "@report.pdf"), your application uses the MCP client to fetch that resource from the server and include its contents directly in the prompt sent to Claude.

**VI:** Luồng hoạt động rất đơn giản: khi người dùng muốn tham chiếu đến một tài liệu (chẳng hạn bằng cách gõ "@report.pdf"), ứng dụng của bạn sẽ dùng MCP client để lấy resource đó từ server và đưa trực tiếp nội dung của nó vào prompt gửi cho Claude.

## Implementing Resource Reading
## Triển khai chức năng đọc resource

> **EN:**
> The core functionality requires a `read_resource` function in your MCP client. This function takes a URI parameter identifying which resource to fetch:

**VI:** Chức năng cốt lõi này đòi hỏi phải có một hàm `read_resource` trong MCP client của bạn. Hàm này nhận một tham số URI để xác định resource cần lấy:

```
async def read_resource(self, uri: str) -> Any:
    result = await self.session().read_resource(AnyUrl(uri))
    resource = result.contents[0]
```

> **EN:**
> The response from the MCP server contains a `contents` list. You typically only need the first element, which contains the actual resource data along with metadata like the MIME type.

**VI:** Phản hồi từ MCP server chứa một danh sách `contents`. Thông thường bạn chỉ cần phần tử đầu tiên, nơi chứa dữ liệu thực tế của resource cùng với metadata như kiểu MIME (MIME type).

## Handling Different Content Types
## Xử lý các loại nội dung khác nhau

> **EN:**
> Resources can return different types of content, so your client needs to parse them appropriately. The MIME type tells you how to handle the data:

**VI:** Các resource có thể trả về nhiều loại nội dung khác nhau, vì vậy client của bạn cần phân tích dữ liệu (parse) một cách phù hợp. Kiểu MIME sẽ cho bạn biết cách xử lý dữ liệu:

```
if isinstance(resource, types.TextResourceContents):
    if resource.mimeType == "application/json":
        return json.loads(resource.text)

    return resource.text
```

> **EN:**
> This approach ensures that JSON resources are properly parsed into Python objects, while plain text resources are returned as strings. The MIME type acts as your hint for determining the correct parsing strategy.

**VI:** Cách tiếp cận này đảm bảo các resource dạng JSON được parse đúng cách thành đối tượng Python, trong khi các resource văn bản thuần (plain text) được trả về dưới dạng chuỗi. Kiểu MIME đóng vai trò gợi ý giúp bạn xác định đúng chiến lược xử lý.

## Required Imports
## Các import cần thiết

> **EN:**
> To make this work properly, you'll need these imports in your MCP client:

**VI:** Để đoạn mã này hoạt động đúng, bạn sẽ cần thêm các lệnh import sau vào MCP client:

```
import json
from pydantic import AnyUrl
```

> **EN:**
> The `json` module handles parsing JSON responses, while `AnyUrl` ensures proper type handling for the URI parameter.

**VI:** Module `json` đảm nhận việc parse phản hồi JSON, còn `AnyUrl` đảm bảo việc xử lý kiểu dữ liệu chính xác cho tham số URI.

## Testing Resource Access
## Kiểm thử truy cập resource

> **EN:**
> Once implemented, you can test the functionality through your CLI application. When you type something like "What's in the @report.pdf document?", the system should:

**VI:** Sau khi triển khai xong, bạn có thể kiểm thử chức năng này thông qua ứng dụng CLI của mình. Khi bạn nhập một câu như "What's in the @report.pdf document?", hệ thống sẽ:

> **EN:**
> - Show available resources in an autocomplete list

**VI:** - Hiển thị các resource khả dụng trong danh sách tự động hoàn thành (autocomplete)

> **EN:**
> - Allow you to select a resource

**VI:** - Cho phép bạn chọn một resource

> **EN:**
> - Fetch the resource content automatically

**VI:** - Tự động lấy nội dung của resource

> **EN:**
> - Include that content in the prompt to Claude

**VI:** - Đưa nội dung đó vào trong prompt gửi cho Claude

> **EN:**
> The key advantage is that Claude receives the document content directly in the prompt, eliminating the need for tool calls to access the information. This makes interactions faster and more efficient.

**VI:** Lợi ích cốt lõi là Claude nhận được nội dung tài liệu trực tiếp trong prompt, loại bỏ nhu cầu phải dùng tool call để truy cập thông tin. Nhờ vậy, các tương tác trở nên nhanh chóng và hiệu quả hơn.

## Integration with Your Application
## Tích hợp với ứng dụng của bạn

> **EN:**
> Remember that the MCP client code you write gets used by other parts of your application. The `read_resource` function becomes a building block that other components can call to fetch document contents, list available resources, or integrate resource data into prompts.

**VI:** Hãy nhớ rằng đoạn code MCP client bạn viết sẽ được các phần khác trong ứng dụng sử dụng. Hàm `read_resource` trở thành một thành phần nền tảng để các module khác gọi tới nhằm lấy nội dung tài liệu, liệt kê các resource hiện có, hoặc tích hợp dữ liệu resource vào prompt.

> **EN:**
> This separation of concerns keeps your code clean: the MCP client handles communication with the server, while your application logic focuses on how to use that data effectively.

**VI:** Sự tách biệt trách nhiệm (separation of concerns) này giúp code của bạn luôn gọn gàng: MCP client xử lý việc giao tiếp với server, còn phần logic ứng dụng tập trung vào cách sử dụng dữ liệu đó một cách hiệu quả.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We have defined two separate resources inside of our MCP server. So now our client needs the ability to request these resources. To do so, we're going to add in a single function inside of our MCP client. And remember, this MCP client is going to have some functionality that we're putting together that is going to be used by the rest of our application. And I've already put together that code already. So somewhere else inside this project, something is going to try to make use of this function that we're about to add into the MCP client. To get started, I'm going to open up the MCP client file again. I'm going to scroll down and find read resource right here. So our goal inside here is to read a particular resource by making a request off to our MCP server and then parse the contents that come back depending upon its mime type and then just return whatever data we get. So you'll notice that a argument to it is the URI. This is going to be the URI of the resource that we want to fetch from the server.

**VI [00:00]:** Chúng ta đã định nghĩa xong hai resource riêng biệt bên trong MCP server của mình. Vậy nên bây giờ client cần có khả năng yêu cầu các resource này. Để làm điều đó, chúng ta sẽ thêm một hàm duy nhất vào bên trong MCP client. Và hãy nhớ rằng, MCP client này sẽ chứa một số chức năng mà chúng ta đang lắp ghép để các phần còn lại của ứng dụng sử dụng. Tôi cũng đã chuẩn bị sẵn phần code đó rồi. Vì vậy, ở một nơi khác trong dự án này, sẽ có chỗ gọi tới hàm mà chúng ta sắp thêm vào MCP client. Để bắt đầu, tôi sẽ mở lại file MCP client, cuộn xuống và tìm hàm `read_resource` ngay tại đây. Mục tiêu của chúng ta bên trong hàm này là đọc một resource cụ thể bằng cách gửi yêu cầu tới MCP server, sau đó parse phần nội dung trả về tùy theo kiểu MIME của nó rồi trả về dữ liệu thu được. Bạn sẽ thấy hàm nhận một tham số là URI — đây chính là URI của resource mà chúng ta muốn lấy từ server.

> **EN [00:57]:** In order to make request, just to get all of our types nicely, we're going to add two imports at the very top of the file. I'm going to add in an import for the JSON module. And from PyDientTik, I will import AnyURL. Then I'll go back down. to our read resource function. I'm going to clear out the comment in the return statement. Then I'll get a result from calling await. self. session. I want to read resource. And then again, this is really just to get the types to work out. We're going to put in an AnyURL with the input URI. Then I'm going to take from that result. response or excuse me, result.contents at zero. And I want to make this clear right here why we were adding this in. So just a moment ago inside of our inspector, we saw the response we get back. So this is essentially that result variable. Result has a contents list. And there's going to be a list of elements inside there. We really only care about

**VI [00:57]:** Để gửi yêu cầu và đảm bảo mọi kiểu dữ liệu đều khớp chuẩn, chúng ta sẽ thêm hai lệnh import ở ngay đầu file. Tôi sẽ thêm lệnh import module `json`, và từ Pydantic, tôi sẽ import `AnyUrl`. Sau đó tôi quay xuống hàm `read_resource`. Tôi sẽ xóa dòng comment ở câu lệnh return đi, rồi lấy kết quả từ việc gọi `await self.session.read_resource`, và một lần nữa — bước này chủ yếu để khớp kiểu dữ liệu — chúng ta sẽ truyền vào `AnyUrl` bọc lấy URI đầu vào. Tiếp theo, tôi sẽ lấy phần tử tại vị trí 0 từ `result.contents`. Tôi muốn làm rõ chỗ này lý do vì sao chúng ta thêm đoạn đó vào: lúc nãy trong Inspector, chúng ta đã thấy phản hồi trả về trông như thế nào. Về cơ bản, đó chính là biến `result` này. `result` có một danh sách `contents`, bên trong chứa danh sách các phần tử, và chúng ta thực sự chỉ quan tâm đến

> **EN [01:59]:** the very first one. So I want to get the first dictionary. I want to access the type property and the mime type. I want specifically the MIME type because it's going to help me understand what kind of data we got back. If it is JSON, then I want to make sure I parse the text as JSON and return that result. So let me show you how we're going to do that. I'm going to add in a if isinstance(resource.contents[0], ResourceTypeText) and resource.mime_type == "application/json": # This is our hint. If the server told us that it's giving us back some JSON, we need to make sure that we parse the text content as JSON. So I will return in that case json.loads(resource.text).

**VI [01:59]:** phần tử đầu tiên. Vì vậy tôi muốn lấy dictionary đầu tiên đó, rồi truy cập vào thuộc tính type và kiểu MIME. Tôi cần cụ thể kiểu MIME vì nó giúp tôi hiểu loại dữ liệu mà chúng ta nhận về là gì. Nếu đó là JSON, tôi cần đảm bảo mình parse đoạn text dưới dạng JSON và trả về kết quả đó. Để tôi chỉ cho bạn cách chúng ta làm việc này. Tôi sẽ thêm vào: `if isinstance(resource.contents[0], ResourceTypeText) and resource.mime_type == "application/json":` — đây chính là dấu hiệu nhận biết của chúng ta. Nếu server báo rằng nó đang trả về JSON, chúng ta cần đảm bảo parse nội dung text đó thành JSON. Vì thế trong trường hợp đó tôi sẽ trả về `json.loads(resource.text)`.

> **EN [02:46]:** And then otherwise, if we don't fall into that if statement and return early, I want to just return resource.text. So in this scenario, we'd be returning the text as just plain text or not parsing anything. So this would really be the case in which we get back the contents of a single document. All right, so that should really be it. We've got our read resource put together. Now again, I want to remind you, I know I've said this several times, but I just want to remind you because I think it might be a little bit unclear. The code that we're writing inside of the MCP client is being used from several other places inside of this code base. So somewhere else in this code base, we're going to be calling that function that we just put together to get the list of document names and then eventually get the contents of a document to put into a prompt. So at this point, everything should essentially work because the rest of the work has already been done for us. So with that in mind, let's go back over to our terminal and we're gonna test out our CLI application again and see if this mention feature works. Okay, so back over here, I'll do a `uvicorn main:app --reload` and now I should be able to say something

**VI [02:46]:** Còn ngược lại, nếu không rơi vào câu lệnh `if` đó để return sớm, tôi chỉ cần trả về `resource.text`. Trong tình huống này, chúng ta sẽ trả về văn bản dưới dạng plain text thuần túy mà không parse gì cả. Đây chính là trường hợp chúng ta nhận về nội dung của một tài liệu đơn lẻ. Được rồi, về cơ bản thế là xong, chúng ta đã hoàn thiện hàm `read_resource`. Một lần nữa, tôi muốn nhắc lại — biết là tôi đã nói điều này vài lần rồi, nhưng tôi vẫn muốn nhắc lại vì sợ chỗ này hơi khó hình dung: đoạn code chúng ta đang viết bên trong MCP client được sử dụng từ nhiều nơi khác nhau trong codebase này. Ở đâu đó trong codebase, chúng ta sẽ gọi hàm vừa tạo để lấy danh sách tên tài liệu, rồi sau đó lấy nội dung của một tài liệu để đưa vào prompt. Đến bước này, về cơ bản mọi thứ đã phải chạy được vì toàn bộ phần việc còn lại đã được làm sẵn cho chúng ta. Với suy nghĩ đó, hãy quay lại terminal và kiểm thử lại ứng dụng CLI xem tính năng mention này có hoạt động không. Ok, quay lại đây, tôi sẽ chạy lệnh `uvicorn main:app --reload` và bây giờ tôi có thể gõ thử một câu

> **EN [03:53]:** like what's in the at and there we go, I see my list of resources and I can use the arrow key to scroll through. Once I am at a resource, I like, I'll just hit space and we'll insert that resource. So what's in the report.pdf document? And now, I can tell you that everything is working as expected here. In other words, the contents of this document is being sent off to Claude inside the prompt. So if I submit this, I should see an immediate response and it's going to tell me what is inside of Report PDF. So this time around, Claude did not have to use a tool to read the contents of the document. All right, so that is resources.

**VI [03:53]:** như kiểu "what's in the @" và đó, bạn thấy danh sách resource của tôi hiện ra và tôi có thể dùng phím mũi tên để cuộn qua lại. Khi đến đúng resource mình muốn, tôi chỉ cần nhấn phím Space để chèn resource đó vào. Vậy là thành "what's in the report.pdf document?". Và giờ đây, tôi có thể khẳng định với bạn rằng mọi thứ đang hoạt động đúng như kỳ vọng. Nói cách khác, nội dung của tài liệu này đang được gửi kèm cho Claude ngay bên trong prompt. Nếu tôi gửi đi, tôi sẽ thấy phản hồi ngay lập tức và Claude sẽ cho tôi biết bên trong file `report.pdf` có gì. Lần này, Claude không cần phải sử dụng bất kỳ tool nào để đọc nội dung tài liệu nữa. Được rồi, đó chính là toàn bộ về resources.

> **EN [04:33]:** Again, we make use of resources to expose some amount of information from our MCP server.

**VI [04:33]:** Một lần nữa, chúng ta tận dụng resources để cung cấp một lượng thông tin nhất định từ MCP server ra bên ngoài.
