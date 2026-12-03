# 9.7 — Defining resources
**Tiêu đề (VI):** Định nghĩa resources
- **Khóa học:** Building with the Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287782
- **Bản tiếng Anh nguyên gốc:** [`07-defining-resources.en.md`](./07-defining-resources.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP servers allow you to expose data to clients, similar to GET request handlers in a typical HTTP server. They're perfect for scenarios where you need to fetch information rather than perform actions.

**VI:** Resources (tài nguyên) trong MCP server cho phép bạn cung cấp dữ liệu cho client, tương tự như các handler xử lý request GET trong một HTTP server thông thường. Chúng rất phù hợp cho những tình huống bạn cần lấy thông tin thay vì thực hiện hành động.

## Understanding Resources Through an Example
## Tìm hiểu Resources qua một ví dụ

> **EN:**
> Let's say you want to build a document mention feature where users can type `@document_name` to reference files. This requires two operations:

**VI:** Giả sử bạn muốn xây dựng tính năng nhắc đến tài liệu (document mention), nơi người dùng có thể gõ `@document_name` để tham chiếu tới các tệp. Tính năng này cần hai thao tác:

> **EN:**
> - Getting a list of all available documents (for autocomplete)

**VI:** - Lấy danh sách tất cả các tài liệu hiện có (để phục vụ tự động gợi ý)

> **EN:**
> - Fetching the contents of a specific document (when mentioned)

**VI:** - Lấy nội dung của một tài liệu cụ thể (khi được nhắc đến)

> **EN:**
> When a user types `@`, you need to show available documents. When they submit a message with a mention, you automatically inject that document's content into the prompt sent to Claude.

**VI:** Khi người dùng gõ `@`, bạn cần hiển thị danh sách các tài liệu hiện có. Khi họ gửi tin nhắn có đề cập (mention) một tài liệu, bạn sẽ tự động chèn nội dung của tài liệu đó vào prompt gửi cho Claude.

## How Resources Work
## Cách Resources hoạt động

> **EN:**
> Resources follow a request-response pattern. Your client sends a `ReadResourceRequest` with a URI, and the MCP server responds with the data. The URI acts like an address for the resource you want to access.

**VI:** Resources hoạt động theo mô hình request-response (yêu cầu - phản hồi). Client của bạn gửi một `ReadResourceRequest` kèm theo URI, và MCP server sẽ phản hồi lại bằng dữ liệu tương ứng. URI đóng vai trò như địa chỉ của resource mà bạn muốn truy cập.

## Types of Resources
## Các loại Resources

> **EN:**
> There are two types of resources:

**VI:** Có hai loại resources:

> **EN:**
> - Direct Resources: Static URIs that don't change, like `docs://documents`

**VI:** - Direct Resources (Resource trực tiếp): Các URI tĩnh không thay đổi, chẳng hạn như `docs://documents`

> **EN:**
> - Templated Resources: URIs with parameters, like `docs://documents/{doc_id}`

**VI:** - Templated Resources (Resource theo mẫu): Các URI có chứa tham số, chẳng hạn như `docs://documents/{doc_id}`

> **EN:**
> For templated resources, the Python SDK automatically parses parameters from the URI and passes them as keyword arguments to your function.

**VI:** Đối với templated resources, Python SDK sẽ tự động phân tích (parse) các tham số từ URI và truyền chúng dưới dạng keyword argument vào hàm của bạn.

## Implementing Resources
## Triển khai Resources

> **EN:**
> Resources are defined using the `@mcp.resource()` decorator. Here's how to create both types:

**VI:** Resources được định nghĩa bằng decorator `@mcp.resource()`. Dưới đây là cách tạo cả hai loại:

### Direct Resource (List Documents)
### Direct Resource (Liệt kê tài liệu)

```
@mcp.resource(
    "docs://documents",
    mime_type="application/json"
)
def list_docs() -> list[str]:
    return list(docs.keys())
```

### Templated Resource (Fetch Document)
### Templated Resource (Lấy nội dung tài liệu)

```
@mcp.resource(
    "docs://documents/{doc_id}",
    mime_type="text/plain"
)
def fetch_doc(doc_id: str) -> str:
    if doc_id not in docs:
        raise ValueError(f"Doc with id {doc_id} not found")
    return docs[doc_id]
```

## MIME Types
## MIME Types

> **EN:**
> Resources can return any type of data - strings, JSON, binary, etc. The `mime_type` parameter gives clients a hint about what kind of data you're returning:

**VI:** Resources có thể trả về bất kỳ kiểu dữ liệu nào — chuỗi (string), JSON, nhị phân (binary), v.v. Tham số `mime_type` cung cấp gợi ý cho client biết loại dữ liệu bạn đang trả về:

> **EN:**
> - `application/json` - Structured JSON data

**VI:** - `application/json` - Dữ liệu JSON có cấu trúc

> **EN:**
> - `text/plain` - Plain text content

**VI:** - `text/plain` - Nội dung văn bản thuần (plain text)

> **EN:**
> - Any other valid MIME type for different data formats

**VI:** - Bất kỳ MIME type hợp lệ nào khác cho các định dạng dữ liệu khác nhau

> **EN:**
> The MCP Python SDK automatically serializes your return values. You don't need to manually convert to JSON strings.

**VI:** MCP Python SDK tự động tuần tự hóa (serialize) các giá trị trả về của bạn. Bạn không cần phải chuyển đổi thủ công sang chuỗi JSON.

## Testing Resources
## Kiểm thử Resources

> **EN:**
> You can test your resources using the MCP Inspector. Run your server with:

**VI:** Bạn có thể kiểm thử các resource của mình bằng MCP Inspector. Chạy server của bạn với lệnh:

```
uv run mcp dev mcp_server.py
```

> **EN:**
> Then connect to the inspector in your browser. You'll see:

**VI:** Sau đó kết nối tới Inspector trên trình duyệt. Bạn sẽ thấy:

> **EN:**
> - Resources: Lists your direct/static resources

**VI:** - Resources: Liệt kê các direct/static resource của bạn

> **EN:**
> - Resource Templates: Shows templated resources that accept parameters

**VI:** - Resource Templates: Hiển thị các templated resource có nhận tham số

> **EN:**
> Click on any resource to test it and see the exact response structure your client will receive.

**VI:** Nhấp vào bất kỳ resource nào để kiểm thử và xem chính xác cấu trúc phản hồi mà client của bạn sẽ nhận được.

## Key Points
## Điểm chính cần nhớ

> **EN:**
> - Resources expose data, tools perform actions

**VI:** - Resources cung cấp dữ liệu, còn tools thực hiện hành động

> **EN:**
> - Use direct resources for static data, templated resources for parameterized queries

**VI:** - Dùng direct resources cho dữ liệu tĩnh, và templated resources cho các truy vấn có tham số

> **EN:**
> - MIME types help clients understand response format

**VI:** - MIME types giúp client hiểu định dạng của dữ liệu phản hồi

> **EN:**
> - The SDK handles serialization automatically

**VI:** - SDK tự động xử lý việc tuần tự hóa (serialization)

> **EN:**
> - Parameter names in templated URIs become function arguments

**VI:** - Tên tham số trong templated URI sẽ trở thành tham số của hàm

> **EN:**
> Resources provide a clean way to make data available to MCP clients, enabling features like document mentions, file browsing, or any scenario where you need to fetch information from your server.

**VI:** Resources mang lại một cách thức gọn gàng để cung cấp dữ liệu cho các MCP client, hỗ trợ các tính năng như đề cập (mention) tài liệu, duyệt file, hoặc bất kỳ kịch bản nào cần lấy thông tin từ server của bạn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to move on to the next major feature inside of MCP servers, which is Resources. To help you understand resources, we're going to be implementing another feature inside of our project. Here's what we're going to add in. I want to allow a user to mention a document by putting in an add symbol and then the name of a document. Whenever they do so, I want to automatically fetch the contents of that document and insert it into the prompt that we send off to Claude. So in total, there's kind of two aspects to this feature. Whenever user types out the at symbol inside the message, we're going to automatically show a list of all the different documents that they can mention inside of a little autocomplete window. Then whenever user submits a message with a mention inside of it, we're going to automatically get the contents of that document and insert it into the prompt that we send off to Claude.

**VI [00:00]:** Trong video này, chúng ta sẽ chuyển sang tính năng chính tiếp theo bên trong MCP server, đó là Resources. Để giúp bạn hiểu rõ về resources, chúng ta sẽ triển khai thêm một tính năng mới trong dự án của mình. Đây là những gì chúng ta sẽ thêm vào: tôi muốn cho phép người dùng đề cập (mention) một tài liệu bằng cách gõ ký tự `@` rồi đến tên của tài liệu đó. Bất cứ khi nào họ làm vậy, tôi muốn tự động lấy nội dung của tài liệu đó và chèn vào prompt mà chúng ta gửi cho Claude. Như vậy, tính năng này gồm hai phần chính. Bất cứ khi nào người dùng gõ ký tự `@` trong tin nhắn, chúng ta sẽ tự động hiển thị danh sách tất cả các tài liệu mà họ có thể đề cập trong một cửa sổ gợi ý tự động (autocomplete). Sau đó, khi người dùng gửi tin nhắn có chứa đề cập đó, chúng ta sẽ tự động lấy nội dung của tài liệu và chèn vào prompt gửi cho Claude.

> **EN [00:45]:** So for example, if a user says something like what's in the atchreport.pdf file, I would want to assemble a prompt like this and send it to Claude. So we're going to have the query inside there from the user, and then we're also going to tell Claude that the user might have referenced some document, and here is the contents of the document. So the approach here or the idea here is that we will not have to rely upon Claude to go and make use of some tool to figure out what is inside of the report.pdf file. Instead, the user can just preemptively mention the file, and we're going to automatically insert some context ahead of time. Now, one thing I want to clarify here is that we're kind of talking about two separate features. The first feature is that whenever a user types in the at symbol, we really need the MCVP server to give us a list of all the different documents that the user can possibly mention.

**VI [00:45]:** Ví dụ, nếu người dùng nhập một câu như "nội dung trong file `@report.pdf` là gì", tôi muốn ghép thành một prompt như thế này rồi gửi cho Claude: trong đó có câu truy vấn từ người dùng, đồng thời chúng ta cũng cho Claude biết rằng người dùng có thể đã tham chiếu đến một tài liệu nào đó, và đây là nội dung của tài liệu đó. Ý tưởng ở đây là chúng ta sẽ không cần phải dựa vào việc Claude tự đi gọi một tool nào đó để tìm hiểu xem bên trong file `report.pdf` có gì. Thay vào đó, người dùng chỉ cần chủ động đề cập đến file, và chúng ta sẽ tự động chèn sẵn ngữ cảnh (context) vào từ trước. Một điểm tôi muốn làm rõ ở đây là thực chất chúng ta đang nói đến hai tính năng riêng biệt. Tính năng đầu tiên là bất cứ khi nào người dùng gõ ký tự `@`, chúng ta cần MCP server trả về cho chúng ta danh sách tất cả các tài liệu mà người dùng có thể đề cập.

> **EN [01:31]:** And then the second aspect here is that whenever a user submits a message that contains a mention, then we need the MCP server to give us the contents of a single document. To get this information out of our MCP server, we are going to be making use of resources. Resources allow our MCP server to expose some amount of data to the client. We usually define one resource for each distinct read operation. So in our example, we need to get a list of documents and read the contents of a single document. So we would probably end up making two separate resources. One resource would be responsible for returning just a list of document names so we can put them inside the autocomplete, and then we would probably make another resource that will expose the contents of a single document based upon its document ID. When we define these resources, they are going to be accessed through our MCP client. So the entire flow that we're going to eventually put together here, whenever user types in something like what's in the app and then presumably they're going to put in something right there, as soon as they type in that app character, we need to display a list of document

**VI [01:31]:** Và khía cạnh thứ hai là bất cứ khi nào người dùng gửi một tin nhắn có chứa đề cập (mention), chúng ta cần MCP server trả về nội dung của một tài liệu cụ thể. Để lấy những thông tin này từ MCP server, chúng ta sẽ sử dụng resources. Resources cho phép MCP server cung cấp một lượng dữ liệu nhất định ra bên ngoài cho client. Thông thường, chúng ta định nghĩa một resource cho mỗi thao tác đọc riêng biệt. Vậy trong ví dụ của chúng ta, chúng ta cần lấy danh sách tài liệu và đọc nội dung của một tài liệu đơn lẻ. Do đó, có lẽ chúng ta sẽ tạo hai resource riêng biệt: một resource chịu trách nhiệm chỉ trả về danh sách tên các tài liệu để đưa vào cửa sổ autocomplete, và một resource khác để cung cấp nội dung của một tài liệu dựa trên document ID của nó. Khi định nghĩa các resource này, chúng sẽ được truy cập thông qua MCP client của chúng ta. Như vậy toàn bộ luồng hoạt động mà chúng ta sẽ xây dựng là: khi người dùng gõ một câu như "nội dung trong `@`..." rồi chuẩn bị nhập tiếp, ngay khi họ vừa gõ ký tự `@`, chúng ta cần hiển thị danh sách tên

> **EN [02:34]:** names to put in the auto complete. So our code is going to reach out to the MCP client, which in turn is going to send a read resource request off to the MCP server. Inside of that read resource request, we're going to include something called the URI. That is essentially the address of the resource we want to read. This URI gets defined whenever we put together our resource initially. So the URI is that right there. When we send off this read resource request, the MCP server is going to look at the exact URI that we put inside of here, and then run the function we put together right there. Take the result and send it back to us inside of a read resource result message. We can then take the data inside there and display it inside of our autocomplete or do whatever else we need to do with it. There are two different types of resources, direct and templated. You'll also sometimes see direct resources referred to as static resources. A direct resource just has a static URI, so it's always going to be the exact same thing, such as docs, colon slash slash documents.

**VI [02:34]:** các tài liệu để đưa vào phần autocomplete. Lúc này code của chúng ta sẽ gọi đến MCP client, và MCP client sẽ gửi một `ReadResourceRequest` đến MCP server. Bên trong yêu cầu đọc resource đó, chúng ta sẽ đính kèm một thứ gọi là URI — về cơ bản đây là địa chỉ của resource mà chúng ta muốn đọc. URI này được định nghĩa ngay từ khi chúng ta tạo resource ban đầu, chính là phần này ở đây. Khi chúng ta gửi `ReadResourceRequest` đi, MCP server sẽ đối chiếu đúng URI được truyền vào, rồi chạy hàm mà chúng ta đã viết ở đó, lấy kết quả và gửi trả lại cho chúng ta trong một thông điệp kết quả đọc resource. Sau đó, chúng ta có thể lấy dữ liệu bên trong đó để hiển thị trong autocomplete hoặc làm bất cứ việc gì khác cần thiết. Có hai loại resource khác nhau là direct (trực tiếp) và templated (theo mẫu). Đôi khi bạn cũng sẽ thấy direct resources được gọi là static resources (resource tĩnh). Một direct resource chỉ có một URI tĩnh, tức là nó luôn giữ nguyên một giá trị cố định, chẳng hạn như `docs://documents`.

> **EN [03:38]:** A templated resource will have one or more parameters inside of its URI. So for example, we might have documents slash, and then kind of a wild card right here. So we can put in any document ID we want to. And whenever we ask for this resource, that document ID right there inside the URI will be automatically parsed by the Python MCP SDK and provided as a keyword argument to our function. The keyword argument will have the exact same name of whatever string you put in right there. So Doc ID right there will be Doc ID right there. As you can probably guess, we'll make use of templated resources anytime that we want to allow a little bit more selection or variety or customization in what someone is asking for out of our MCP server. Implementing resources is pretty straightforward. So let's go back over to our editor and we're going to add in some resources to our server right away.

**VI [03:38]:** Một templated resource sẽ có một hoặc nhiều tham số bên trong URI của nó. Ví dụ, chúng ta có thể có `documents/` và tiếp theo là một dạng wildcard ở đây để có thể truyền vào bất kỳ document ID nào mình muốn. Và mỗi khi chúng ta yêu cầu resource này, document ID nằm trong URI đó sẽ được Python MCP SDK tự động phân tích (parse) và truyền vào hàm của chúng ta dưới dạng keyword argument. Keyword argument này sẽ có tên giống hệt chuỗi mà bạn đặt ở vị trí đó — vì vậy Doc ID ở đây sẽ tương ứng với Doc ID ở trong hàm. Như bạn có thể đoán, chúng ta sẽ sử dụng templated resources bất cứ khi nào muốn cho phép sự lựa chọn, đa dạng hoặc tùy biến linh hoạt hơn đối với những gì người dùng yêu cầu từ MCP server. Việc triển khai resources khá đơn giản, vậy nên hãy quay lại trình soạn thảo code và bắt đầu thêm một số resource vào server của chúng ta ngay nhé.

> **EN [04:27]:** All right, so back over inside my editor, I will find the MCP server.py file. I'm then going to scroll down a little bit and I'm going to find some comments for writing a resource to return all document IDs and writing a resource to return the contents of a particular document. Now for this first one right here, I put in the comment document IDs. Remember for us, our document IDs are essentially the name of the document. So for us, we're really just returning these IDs. They're going to serve the purpose of the name. That means we can put them directly into that autocomplete element. All right, so to make our resource, I'm going to delete that to do. and then I'll add in a MCP.resource. The first argument is going to be the URI for accessing this thing. Again, it's kind of equivalent to a route handler.

**VI [04:27]:** Được rồi, quay lại trình soạn thảo code của mình, tôi sẽ mở file `MCP server.py`. Sau đó tôi cuộn xuống một chút và thấy các dòng chú thích ghi phần việc viết một resource trả về tất cả document ID, và viết một resource trả về nội dung của một tài liệu cụ thể. Ở phần đầu tiên này, tôi có ghi chú thích là document IDs. Hãy nhớ rằng với ứng dụng của chúng ta, các document ID thực chất chính là tên của tài liệu. Vậy nên ở đây chúng ta chỉ đơn giản là trả về các ID này; chúng sẽ đóng vai trò làm tên tài liệu luôn. Điều đó có nghĩa là chúng ta có thể đưa trực tiếp chúng vào thành phần autocomplete. Được rồi, để tạo resource, tôi sẽ xóa dòng TODO đó đi, rồi thêm vào `@mcp.resource()`. Đối số đầu tiên sẽ là URI dùng để truy cập resource này — một lần nữa, nó khá giống với một route handler.

> **EN [05:12]:** So I will use docs, colon slash slash documents, and I'm also going to add in a MIME type of application slash JSON. A resource can return any type of data, so it can be plain text, it can be JSON, it can be binary data, anything. is up to us to kind of give our client a hint as to what kind of data we are returning. To do so, we're going to define this MIME type. A MIME type of application slash JSON is a hint to our client, who's eventually going to ask for this resource right here, that we're going to be sending back a string that contains some structured JSON data. And so it would be up to our client to de-serialize that data, or essentially turn it into some usable data structure. Underneath that decorator, I'll write out my function of list docs, and I'm going to return a list of strings. And then inside there, I will return list docs keys. So just take all the keys out of that dictionary and turn it into a list, and I'm going to return it. Now, you'll notice that we are not returning distinct JSON here.

**VI [05:12]:** Vì vậy, tôi sẽ dùng docs://documents, đồng thời thêm vào một MIME type là application/json. Một resource có thể trả về bất kỳ loại dữ liệu nào: có thể là văn bản thuần (plain text), JSON, dữ liệu nhị phân, hay bất cứ thứ gì. Nhiệm vụ của chúng ta là gợi ý cho client biết loại dữ liệu mà chúng ta đang trả về. Để làm được điều đó, chúng ta sẽ định nghĩa MIME type này. MIME type application/json là một gợi ý cho client — bên mà sau này sẽ yêu cầu chính resource này — rằng chúng ta sẽ gửi lại một chuỗi chứa dữ liệu JSON có cấu trúc. Và phía client sẽ cần phải deserialize dữ liệu đó, hay nói cách khác là chuyển nó thành một cấu trúc dữ liệu có thể sử dụng được. Ngay bên dưới decorator đó, tôi sẽ viết hàm list docs với giá trị trả về là một danh sách các chuỗi. Sau đó ở bên trong hàm, tôi sẽ trả về list của docs keys — tức là lấy toàn bộ các key ra khỏi dictionary đó, chuyển thành một list rồi trả về. Bây giờ, bạn sẽ nhận thấy rằng chúng ta không trực tiếp trả về một chuỗi JSON riêng biệt ở đây.

> **EN [06:15]:** In other words, we're not actually returning a string. The MCP Python SDK is going to automatically take whatever we return and turn it into a string for us. All right, let's take care of our second resource. So I'm going to delete that comment and then replace it with MCP resource, docs, colon slash slash documents. And then this time I want a templated resource because I'm putting in this wildcard right here. And then my mind type this time around, just for a little bit of variety, I'm going to be returning plain text because it's going to be just the contents of the document. And I'm not going to wrap it up in any kind of structure. Now, just so you know, in a real application, something like read a document, I would probably return an entire document record. So some kind of dictionary that contains maybe the ID, the content, the author name, the author ID, and stuff like that. But just for the sake of an example, I'm going to return just the text at the document to show you how we would normally return plain text. So in this scenario, my MIME type would be text plane, and then I will make fetch doc.

**VI [06:15]:** Nói cách khác, chúng ta thực sự không trả về một chuỗi. MCP Python SDK sẽ tự động lấy bất cứ thứ gì chúng ta trả về và chuyển nó thành chuỗi giúp chúng ta. Được rồi, hãy xử lý resource thứ hai của chúng ta. Tôi sẽ xóa phần comment đó đi và thay thế bằng MCP resource docs://documents. Lần này, tôi muốn tạo một templated resource (resource dạng mẫu) vì tôi sẽ đặt một ký tự đại diện (wildcard) ngay tại đây. Và về MIME type lần này, để đa dạng hơn một chút, tôi sẽ trả về plain text vì dữ liệu sẽ chỉ là nội dung của tài liệu chứ không bọc trong bất kỳ cấu trúc nào cả. Cũng lưu ý thêm để bạn nắm rõ: trong một ứng dụng thực tế, với một tác vụ như đọc tài liệu, có lẽ tôi sẽ trả về toàn bộ bản ghi tài liệu — tức là một dạng dictionary chứa ID, nội dung, tên tác giả, ID tác giả và những thông tin tương tự. Nhưng chỉ để làm ví dụ minh họa, tôi sẽ chỉ trả về phần văn bản của tài liệu nhằm cho bạn thấy cách chúng ta thường trả về plain text. Vì vậy trong trường hợp này, MIME type của tôi sẽ là text/plain, và sau đó tôi sẽ tạo hàm fetch doc.

> **EN [07:22]:** I'm going to take doc ID, which is going to be a string, and I'm going to return a string. Once again, whatever word you put right there, it's going to show up as a keyword argument inside of your function. If we added in some additional parameters inside of here, such as maybe doc type or something like that, it would just show up as an additional keyword argument like so. Then inside of here, I'm going to first make sure that the ID that this person is asking for actually exists. So if doc ID not in docs, I'm going to raise a value error with a F string that says doc with ID not found. And then if we get past that check, I'll return docs doc ID. And that's it. Now let's try testing this stuff out inside of our MCP Inspector once again. So remember at our terminal, we can run the command UVRun, MCPDev, MCPServer.py.

**VI [07:22]:** Hàm sẽ nhận vào doc ID có kiểu chuỗi và trả về một chuỗi. Một lần nữa, bất kỳ tên tham số nào bạn đặt ở vị trí đó đều sẽ xuất hiện dưới dạng keyword argument (tham số từ khóa) bên trong hàm của bạn. Nếu chúng ta thêm một vài tham số bổ sung vào đây, chẳng hạn như doc type hoặc thứ gì đó tương tự, thì nó cũng sẽ xuất hiện dưới dạng một keyword argument bổ sung y như vậy. Tiếp theo ở bên trong hàm, trước tiên tôi sẽ đảm bảo rằng ID mà người dùng đang yêu cầu thực sự tồn tại. Do đó, nếu doc ID không có trong docs, tôi sẽ raise một ValueError kèm theo một f-string báo rằng không tìm thấy tài liệu với ID đó. Và nếu vượt qua được bước kiểm tra đó, tôi sẽ trả về docs với key là doc ID. Vậy là xong. Bây giờ hãy thử kiểm tra phần này trong MCP Inspector một lần nữa. Hãy nhớ rằng tại terminal, chúng ta có thể chạy lệnh uv run mcp dev MCPServer.py.

> **EN [08:20]:** That's going to start up a web server at port 6277 or see me 6274 as the default. So I'm going to make sure I open that up inside my browser. Here we go. I'll click connect. I'll then find resources. And then I should be able to list out all the different resources that are available. Now when I list out resources, this is going to be specifically static or direct resources. So I'll see only docs slash documents. And then I can separately list out all my different resource templates. And so I'll see that I have one resource template of FetchDoc. I can first try to run the slash documents right here. We'll see what we get back. So this is the actual message, the exact structure that gets returned from our MCP server. You'll notice that it has a text property and inside there is all the data that we are returning serialized as JSON string. So again, it would be up to us inside of our CLI application to take this text right here and deserialize it from this JSON string into a usable list of strings. Then we can also test out fetch doc. So I'll click on that.

**VI [08:20]:** Lệnh đó sẽ khởi chạy một web server tại cổng 6277 — à nhầm, 6274 mới là cổng mặc định. Tôi sẽ mở địa chỉ đó trong trình duyệt của mình. Rồi, giờ tôi sẽ nhấn Connect, sau đó tìm đến mục Resources, và tôi sẽ có thể liệt kê tất cả các resource khác nhau đang khả dụng. Khi tôi liệt kê các resource, danh sách này sẽ chỉ bao gồm các resource tĩnh (static) hoặc trực tiếp (direct). Vì vậy tôi sẽ chỉ thấy docs/documents. Sau đó, tôi có thể liệt kê riêng tất cả các resource template khác nhau, và sẽ thấy mình có một resource template là FetchDoc. Trước tiên tôi có thể thử chạy /documents ngay tại đây để xem chúng ta nhận lại được gì. Đây chính là thông điệp thực tế, là cấu trúc chính xác được trả về từ MCP server của chúng ta. Bạn sẽ thấy nó có một thuộc tính text, và bên trong đó là toàn bộ dữ liệu mà chúng ta trả về đã được serialize thành một chuỗi JSON. Do đó một lần nữa, phía ứng dụng CLI của chúng ta sẽ phải lấy đoạn text này và deserialize nó từ chuỗi JSON thành một danh sách các chuỗi có thể sử dụng được. Tiếp theo, chúng ta cũng có thể kiểm thử fetch doc. Tôi sẽ nhấp vào đó.

> **EN [09:22]:** I have to enter a doc ID. So I'm going to put it in. I want to read the report.pdf file. And I'll read the resource. And now I should see the contents of that particular document. And you'll notice this I'm around. Once again, I get a text plain. So that's a hint to me that this is plain text. And I should not attempt to deserialize it from JSON in any way.

**VI [09:22]:** Tôi cần nhập một doc ID, nên tôi sẽ điền vào — tôi muốn đọc file report.pdf. Rồi tôi sẽ đọc resource này, và giờ tôi sẽ thấy nội dung của tài liệu cụ thể đó. Bạn cũng sẽ nhận thấy ở lần này, tôi lại nhận được MIME type là text/plain. Đó là gợi ý cho tôi biết đây là văn bản thuần, và tôi không nên cố gắng deserialize nó từ JSON theo bất kỳ cách nào.
