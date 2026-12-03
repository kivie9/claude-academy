# 8.7 — Defining resources
**Tiêu đề (VI):** Định nghĩa resources
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276799
- **Bản tiếng Anh nguyên gốc:** [`07-defining-resources.en.md`](./07-defining-resources.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP servers allow you to expose data to clients, similar to GET request handlers in a typical HTTP server. They're perfect for scenarios where you need to fetch information rather than perform actions.

**VI:** Resources (tài nguyên) trong MCP server cho phép bạn cung cấp dữ liệu cho client, tương tự như các handler xử lý request GET trong một HTTP server thông thường. Chúng rất phù hợp cho những tình huống bạn cần lấy thông tin thay vì thực hiện hành động.

## Understanding Resources
## Tìm hiểu về Resource

> **EN:**
> Think of resources as read-only endpoints that can return any type of data - strings, JSON, binary files, etc. You set a 'mime_type' to give the client a hint about what kind of data you're returning.

**VI:** Hãy xem resource (tài nguyên) như các endpoint chỉ đọc có thể trả về bất kỳ loại dữ liệu nào — chuỗi, JSON, file nhị phân, v.v. Bạn thiết lập 'mime_type' để gợi ý cho client biết loại dữ liệu bạn đang trả về.

> **EN:**
> Resources work by exposing data through URIs (essentially addresses). When a client needs data, it sends a ReadResourceRequest with the specific URI, and your server responds with the requested information.

**VI:** Resource hoạt động bằng cách cung cấp dữ liệu thông qua URI (về cơ bản là các địa chỉ). Khi client cần dữ liệu, nó sẽ gửi một ReadResourceRequest kèm theo URI cụ thể, và server của bạn sẽ phản hồi lại thông tin được yêu cầu.

## Two Types of Resources
## Hai loại Resource

> **EN:**
> There are two main types of resources you can create:

**VI:** Có hai loại resource chính mà bạn có thể tạo:

> **EN:**
> - Direct Resources - Have static URIs that don't contain any parameters (like `docs://documents`)

**VI:** - Direct Resource - Có URI tĩnh, không chứa tham số nào (như `docs://documents`)

> **EN:**
> - Templated Resources - Include parameters in their URIs (like `docs://documents/{doc_id}`)

**VI:** - Templated Resource - Có chứa tham số trong URI (như `docs://documents/{doc_id}`)

> **EN:**
> For templated resources, the Python SDK automatically parses parameters from the URI and passes them as keyword arguments to your function. The parameter name in the URI becomes the argument name in your function.

**VI:** Đối với templated resource, Python SDK sẽ tự động phân tích (parse) các tham số từ URI và truyền chúng dưới dạng keyword argument vào hàm của bạn. Tên tham số trong URI sẽ trở thành tên đối số trong hàm của bạn.

## Implementing Resources
## Triển khai Resources

> **EN:**
> Creating resources is straightforward using the `@mcp.resource()` decorator. Here's how to implement both types:

**VI:** Việc tạo resource rất đơn giản bằng cách sử dụng decorator `@mcp.resource()`. Dưới đây là cách triển khai cả hai loại:

```
@mcp.resource(
    "docs://documents",
    mime_type="application/json"
)
def list_docs() -> list[str]:
    return list(docs.keys())

@mcp.resource(
    "docs://documents/{doc_id}",
    mime_type="text/plain"
)
def fetch_doc(doc_id: str) -> str:
    if doc_id not in docs:
        raise ValueError(f"Doc with id {doc_id} not found")
    return docs[doc_id]
```

> **EN:**
> The MCP Python SDK automatically serializes whatever you return. You don't need to manually convert data to JSON strings - just return the appropriate Python data structure.

**VI:** MCP Python SDK sẽ tự động tuần tự hóa (serialize) bất kỳ dữ liệu nào bạn trả về. Bạn không cần chuyển đổi thủ công dữ liệu sang chuỗi JSON — chỉ cần trả về cấu trúc dữ liệu Python phù hợp.

## Testing Your Resources
## Kiểm thử Resources của bạn

> **EN:**
> You can test resources using the MCP Inspector tool. Start your server with `uv run mcp dev mcp_server.py` and navigate to the web interface.

**VI:** Bạn có thể kiểm thử các resource bằng công cụ MCP Inspector. Khởi chạy server với lệnh `uv run mcp dev mcp_server.py` rồi truy cập vào giao diện web.

> **EN:**
> The inspector separates direct resources from templated ones. Direct resources appear in the main "Resources" section, while templated resources show up under "Resource Templates". You can click on any resource to test it and see the exact response structure your server returns.

**VI:** Inspector tách riêng direct resource và templated resource. Direct resource xuất hiện ở mục chính "Resources", còn templated resource hiển thị trong mục "Resource Templates". Bạn có thể nhấp vào bất kỳ resource nào để kiểm thử và xem chính xác cấu trúc phản hồi mà server của bạn trả về.

## Practical Use Cases
## Các trường hợp sử dụng thực tế

> **EN:**
> Resources are ideal for:

**VI:** Resource rất phù hợp để:

> **EN:**
> - Providing autocomplete data (like document lists)

**VI:** - Cung cấp dữ liệu gợi ý tự động (autocomplete, như danh sách tài liệu)

> **EN:**
> - Fetching file contents or database records

**VI:** - Lấy nội dung file hoặc bản ghi cơ sở dữ liệu

> **EN:**
> - Exposing configuration data

**VI:** - Cung cấp dữ liệu cấu hình

> **EN:**
> - Serving any read-only information your client needs

**VI:** - Phục vụ bất kỳ thông tin chỉ đọc nào mà client của bạn cần

> **EN:**
> The key advantage is that resources allow clients to proactively fetch data without relying on tools or complex interactions. This makes them perfect for features like document mentions, where you want to automatically inject content into prompts based on user references.

**VI:** Ưu điểm cốt lõi là resource cho phép client chủ động lấy dữ liệu mà không cần phụ thuộc vào tool hay các tương tác phức tạp. Điều này khiến chúng trở nên lý tưởng cho những tính năng như nhắc đến tài liệu (document mention), nơi bạn muốn tự động chèn nội dung vào prompt dựa trên tham chiếu của người dùng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to move on to the next major feature inside of MCP servers, which is resources. To help you understand resources, we're going to be implementing another feature inside of our project. Here's what we're going to add in. I want to allow a user to mention a document by putting in an @ symbol and then the name of a document. Whenever they do so, I want to automatically fetch the contents of that document and insert it into the prompt that we send off to Claude. So in total, there's going to be kind of two aspects to this feature. Whenever a user types out the @ symbol inside of a message, we're going to automatically show a list of all the different documents that they can mention inside of a little autocomplete window. Then whenever a user submits a message with a mention inside of it, we're going to automatically get the contents of that document and insert it into the prompt that we send off to Claude.

**VI [00:00]:** Trong video này, chúng ta sẽ chuyển sang tính năng quan trọng tiếp theo bên trong MCP server, đó là resource. Để giúp bạn hiểu rõ về resource, chúng ta sẽ triển khai thêm một tính năng nữa trong dự án của mình. Cụ thể, chúng ta sẽ thêm tính năng cho phép người dùng nhắc đến một tài liệu bằng cách gõ ký tự @ rồi theo sau là tên tài liệu. Bất cứ khi nào họ làm vậy, hệ thống sẽ tự động lấy nội dung của tài liệu đó và chèn vào prompt mà chúng ta gửi tới Claude. Như vậy, tính năng này sẽ gồm hai phần. Mỗi khi người dùng gõ ký tự @ trong tin nhắn, chúng ta sẽ tự động hiển thị danh sách tất cả các tài liệu họ có thể nhắc đến trong một cửa sổ autocomplete nhỏ. Sau đó, mỗi khi người dùng gửi một tin nhắn có chứa mention, chúng ta sẽ tự động lấy nội dung của tài liệu đó và chèn vào prompt gửi tới Claude.

> **EN [00:44]:** So for example, if a user says something like what's in the @report. pdf file, I would want to assemble a prompt like this and send it to Claude. So we're going to have the query inside there from the user and then we're also going to tell Claude that the user might have referenced some document and here is the contents of the document. So the approach here, or the idea here, is that we will not have to rely upon Claude to go and make use of some tool to figure out what is inside of the @report.pdf file. Instead, the user can just preemptively mention the file and we're going to automatically insert some context ahead of time. Now one thing I want to clarify here is that we're kind of talking about two separate features. The first feature is that whenever a user types in the @ symbol, we really need the MCP server to give us a list of all the different documents that the user can possibly mention. And then the second aspect here is that whenever a user submits a message that contains a mention, then we need the MCP server to give us the contents of a single document. To get this information out of our MCP server, we are going to be making use of resources. Resources allow our MCP server to expose some

**VI [00:44]:** Ví dụ, nếu người dùng hỏi đại loại như trong file @report.pdf có gì, tôi muốn ghép thành một prompt như thế này rồi gửi cho Claude. Trong prompt sẽ có câu truy vấn của người dùng, đồng thời chúng ta cũng nói với Claude rằng người dùng có thể đã tham chiếu tới một tài liệu nào đó và đây là nội dung của tài liệu ấy. Cách tiếp cận hay ý tưởng ở đây là chúng ta sẽ không cần phải phụ thuộc vào việc Claude tự đi sử dụng một tool nào đó để tìm hiểu xem bên trong file @report.pdf có gì. Thay vào đó, người dùng chỉ cần chủ động nhắc đến file và chúng ta sẽ tự động chèn sẵn một phần ngữ cảnh vào trước. Có một điều tôi muốn làm rõ ở đây là thực chất chúng ta đang nói đến hai tính năng riêng biệt. Tính năng đầu tiên là mỗi khi người dùng gõ ký tự @, chúng ta thực sự cần MCP server trả về danh sách tất cả các tài liệu mà người dùng có thể nhắc đến. Và khía cạnh thứ hai là mỗi khi người dùng gửi tin nhắn có chứa mention, chúng ta cần MCP server trả về nội dung của một tài liệu đơn lẻ. Để lấy được những thông tin này từ MCP server, chúng ta sẽ sử dụng resource. Resource cho phép MCP server cung cấp một lượng

> **EN [01:49]:** amount of data to the client. We usually define one resource for each distinct read operation. So in our example, we need to get a list of documents and read the contents of a single document. So we would probably end up making two separate resources. One resource would be responsible for returning just a list of document names so we can put them inside the autocomplete. And then we would probably make another resource that will expose the contents of a single document based upon its document ID. When we define these resources, they're going to be accessed through our MCP client. So the entire flow that we're going to eventually put together here whenever user types in something like what's in the @ and then presumably they're going to put in something right there. As soon as they type in that @ character, we need to display a list of document names to put in the autocomplete.

**VI [01:49]:** dữ liệu nhất định cho client. Thông thường, chúng ta sẽ định nghĩa một resource cho mỗi thao tác đọc riêng biệt. Vậy trong ví dụ này, chúng ta cần lấy danh sách tài liệu và đọc nội dung của một tài liệu đơn lẻ, nên nhiều khả năng sẽ tạo ra hai resource tách biệt. Một resource sẽ chịu trách nhiệm chỉ trả về danh sách tên tài liệu để đưa vào khung autocomplete. Và một resource khác sẽ cung cấp nội dung của từng tài liệu dựa trên document ID của nó. Khi chúng ta định nghĩa các resource này, chúng sẽ được truy cập thông qua MCP client. Vì vậy, toàn bộ luồng xử lý mà chúng ta sẽ xây dựng ở đây là: khi người dùng gõ nội dung như what's in the @ rồi chuẩn bị nhập gì đó tiếp theo, ngay khi họ vừa gõ ký tự @, chúng ta cần hiển thị danh sách tên tài liệu để đưa vào khung autocomplete.

> **EN [02:36]:** So our code is going to reach out to the MCP client, which in turn is going to send a read resource request off to the MCP server. Inside of that read resource request, we're going to include something called the URI. That is essentially the address of the resource we want to read. This URI gets defined whenever we put together our resource initially . So the URI is that right there. When we send off this read resource request, the MCP server is going to look at the exact URI that we put inside of here and then run the function we put together right there. Take the result and send it back to us inside of a read resource result message. We can then take the data inside there and display it inside of our autocomplete or do whatever else we need to do with it.

**VI [02:36]:** Vì thế, code của chúng ta sẽ gọi tới MCP client, và client này sẽ gửi một read resource request tới MCP server. Bên trong read resource request đó, chúng ta sẽ đính kèm thứ gọi là URI — về cơ bản chính là địa chỉ của resource mà chúng ta muốn đọc. URI này được định nghĩa ngay từ khi chúng ta khởi tạo resource, chính là phần này đây. Khi chúng ta gửi read resource request đi, MCP server sẽ đối chiếu chính xác URI mà ta truyền vào, rồi chạy hàm chúng ta đã viết ở đó, lấy kết quả và gửi trả về cho chúng ta trong một thông điệp read resource result. Sau đó, chúng ta có thể lấy dữ liệu bên trong để hiển thị vào khung autocomplete hoặc xử lý bất kỳ việc gì khác cần làm với nó.

> **EN [03:23]:** There are two different types of resources, direct and templated. You 'll also sometimes see direct resources referred to as static resources. A direct resource just has a static URI. So it's always going to be the exact same thing, such as docs colon slash documents. A templated resource will have one or more parameters inside of its URI. So for example, we might have documents slash and then kind of a wild card right here . So we can put in any document ID we want to. And whenever we ask for this resource, that document ID right there inside the URI will be automatically parsed by the Python MCP SDK and provided as a keyword argument to our function.

**VI [03:23]:** Có hai loại resource khác nhau: direct và templated. Đôi khi bạn cũng sẽ thấy direct resource được gọi là static resource (resource tĩnh). Một direct resource chỉ có URI tĩnh, tức là lúc nào cũng giống hệt nhau, chẳng hạn như docs://documents. Một templated resource sẽ có một hoặc nhiều tham số bên trong URI của nó. Ví dụ, chúng ta có thể có documents/ rồi theo sau là một phần giữ chỗ linh hoạt ngay đây, để có thể truyền vào bất kỳ document ID nào mình muốn. Và mỗi khi chúng ta yêu cầu resource này, document ID nằm ngay trong URI đó sẽ tự động được Python MCP SDK phân tích và truyền vào hàm của chúng ta dưới dạng keyword argument.

> **EN [04:01]:** The keyword argument will have the exact same name of whatever string you put in right there. So doc ID right there will be doc ID right there. As you can probably guess, we'll make use of templated resources anytime that we want to allow a little bit more selection or variety or customization in what someone is asking for out of our MCP server. Implementing resources is pretty straightforward. So let's go back over to our editor and we're going to add in some resources to our server right away. All right, so back over inside my editor, I will find the MCP server. py file. I'm then going to scroll down a little bit and I'm going to find some comments for writing resource to return all document IDs and writing resource to return the contents of a particular document. Now for this first one right here, I put in the comment document IDs. Remember, for us, our document IDs are essentially the name of the document. So for us, we're really just returning these IDs. They're going to serve the purpose of the name. That means we can put them directly into that auto complete element. All right, so to make our resource, I'm going to delete that to do.

**VI [04:01]:** Keyword argument đó sẽ có tên trùng khớp hoàn toàn với chuỗi bạn đặt ở vị trí này. Vì vậy, doc ID ở trên này sẽ tương ứng với doc ID ở dưới này. Như bạn có thể đoán được, chúng ta sẽ dùng templated resource bất cứ khi nào muốn cho phép sự lựa chọn, đa dạng hoặc tùy biến hơn trong dữ liệu mà người dùng yêu cầu từ MCP server. Việc triển khai resource khá đơn giản. Vì vậy, hãy quay lại trình soạn thảo code và thêm ngay vài resource vào server của chúng ta. Được rồi, quay lại trình soạn thảo, tôi sẽ tìm file mcp_server.py. Sau đó tôi cuộn xuống một chút và tìm các dòng chú thích về việc viết resource để trả về tất cả document ID và viết resource để trả về nội dung của một tài liệu cụ thể. Với phần đầu tiên này, tôi có ghi chú là document ID. Hãy nhớ rằng với chúng ta, document ID thực chất chính là tên tài liệu. Vì vậy, chúng ta thực chất chỉ đang trả về các ID này; chúng sẽ đóng vai trò làm tên tài liệu. Điều đó có nghĩa là ta có thể đưa thẳng chúng vào thành phần autocomplete. Được rồi, để tạo resource, tôi sẽ xóa dòng TODO đó đi.

> **EN [05:02]:** And then I'll add in a MCP resource. The first argument is going to be the URI for accessing this thing. Again, it's kind of equivalent to a route handler. So I will use docs colon slash slash documents. And I'm also going to add in a MIME type of application slash JSON. A resource can return any type of data. So it can be plain text. It can be JSON. It can be binary data, anything. It's up to us to kind of give our client a hint as to what kind of data we are returning. To do so, we're going to define this MIME type. A MIME type of application slash JSON is a hint to our client who's eventually going to ask for this resource right here, that we're going to be sending back a string that contains some structured JSON data. And so it would be up to our client to deserialize that data, or essentially turning into some usable data structure.

**VI [05:02]:** Tiếp theo, tôi sẽ thêm một MCP resource. Tham số đầu tiên sẽ là URI dùng để truy cập resource này. Một lần nữa, nó khá tương đương với một route handler. Vì vậy, tôi sẽ dùng docs://documents. Tôi cũng sẽ thêm vào một MIME type là application/json. Một resource có thể trả về bất kỳ loại dữ liệu nào: có thể là văn bản thuần túy, JSON, dữ liệu nhị phân, bất cứ thứ gì. Chúng ta cần đưa ra gợi ý cho client biết loại dữ liệu mình đang trả về là gì. Để làm vậy, chúng ta sẽ định nghĩa MIME type này. MIME type application/json là một gợi ý cho client — bên sẽ yêu cầu resource này — rằng chúng ta sẽ gửi lại một chuỗi chứa dữ liệu JSON có cấu trúc. Khi đó, client sẽ tự deserialize dữ liệu đó, tức là chuyển đổi nó thành một cấu trúc dữ liệu có thể sử dụng được.

> **EN [05:54]:** Underneath that decorator, I'll write out my function of list docs. And I'm going to return a list of strings. And then inside there, I will return list docs keys. So just take all the keys out of that dictionary and turn it into a list. And I'm going to return it. Now you'll notice that we are not returning distinct JSON here. In other words, we're not actually returning a string. The MCP Python SDK is going to automatically take whatever we return and turn it into a string for us. All right, let's take care of our second resource. So I'm going to delete that comment and then replace it with MCP resource docs colon slash documents. And then this time I want a templated resource because I'm putting in this wild card right here. And then my MIME type this time around, just for a little bit of variety, I'm going to be returning plain text because it's going to be just the contents of the document. And I'm not going to wrap it up in any kind of structure.

**VI [05:54]:** Bên dưới decorator đó, tôi sẽ viết hàm list docs trả về một danh sách các chuỗi. Bên trong hàm, tôi sẽ trả về list(docs.keys()) — tức là lấy toàn bộ các key ra khỏi dictionary đó, chuyển thành một list rồi trả về. Lúc này, bạn sẽ thấy chúng ta không trả về JSON trực tiếp ở đây. Nói cách khác, chúng ta không thực sự trả về một chuỗi. MCP Python SDK sẽ tự động lấy bất cứ giá trị nào chúng ta trả về và chuyển nó thành chuỗi giúp chúng ta. Được rồi, hãy xử lý tiếp resource thứ hai. Tôi sẽ xóa dòng comment đó đi và thay bằng MCP resource docs://documents. Lần này tôi muốn tạo một templated resource (resource dạng mẫu) vì tôi đang đặt một wildcard ngay tại đây. Còn về MIME type lần này, để đa dạng một chút, tôi sẽ trả về văn bản thuần túy vì kết quả chỉ là nội dung của tài liệu và tôi sẽ không bọc nó trong bất kỳ cấu trúc nào.

> **EN [06:52]:** Now just so you know, in a real application, something like read a document, I would probably return an entire document record. So some kind of dictionary that contains maybe the ID, the content, the author name, the author ID and stuff like that. But just for the sake of an example, I'm going to return just the text of the document to show you how we would normally return plain text. So in this scenario, my MIME type would be text plain. And then I will make fetch doc, I'm going to take doc ID, which is going to be a string. And I'm going to return a string. Once again, whatever word you put right there, it's going to show up as a keyword argument inside of your function. If we added in some additional parameters inside of here, such as maybe doc type or something like that, it would just show up as an additional keyword argument like so. Then inside of here, I'm going to first make sure that the ID that this person is asking for actually exists. So if doc ID, not in docs, I'm going to raise a value

**VI [06:52]:** Để bạn nắm rõ thêm, trong một ứng dụng thực tế — chẳng hạn như đọc một tài liệu — có lẽ tôi sẽ trả về toàn bộ bản ghi tài liệu, tức là một dictionary chứa ID, nội dung, tên tác giả, ID tác giả và những thông tin tương tự. Nhưng ở đây, chỉ để làm ví dụ minh họa cách thông thường trả về văn bản thuần túy, tôi sẽ chỉ trả về phần văn bản của tài liệu. Vì vậy trong tình huống này, MIME type của tôi sẽ là text/plain. Tiếp theo, tôi sẽ tạo hàm fetch doc nhận vào doc ID có kiểu chuỗi và trả về một chuỗi. Một lần nữa, bất kỳ từ nào bạn đặt vào vị trí đó đều sẽ xuất hiện dưới dạng một keyword argument bên trong hàm của bạn. Nếu chúng ta thêm một số tham số khác vào đây, chẳng hạn như doc type hay gì đó tương tự, nó cũng sẽ xuất hiện như một keyword argument bổ sung y như vậy. Sau đó, bên trong hàm này, trước tiên tôi sẽ kiểm tra chắc chắn rằng ID mà người dùng yêu cầu thực sự tồn tại. Vì vậy, nếu doc ID không có trong docs, tôi sẽ raise một Value

> **EN [07:54]:** error with a F string that says doc with ID, not found. And then if we get past that check, I'll return docs doc ID. And that's it. Now let's try testing this stuff out inside of our MCP inspector once again. So remember, at our terminal, we can run the command uv run MCP dev MCP server dot pi. That's going to start up a web server at port six two seven seven or see me six two seven four is the default. So I can make sure I open that up inside my browser. Here we go. I'll click connect, I'll then find resources. And then I should be able to list out all the different resources that are available. Now when I list out resources, this is going to be specifically static or direct resources. So I'll see only doc slash documents. And then I can separately list out all my different resource templates. And so we'll see that I have one resource template

**VI [07:54]:** Error kèm theo một f-string thông báo không tìm thấy tài liệu với ID đó. Và nếu vượt qua được bước kiểm tra này, tôi sẽ trả về docs[doc ID]. Vậy là xong. Bây giờ, hãy thử kiểm tra lại phần này bên trong MCP inspector một lần nữa. Hãy nhớ rằng ở terminal, chúng ta có thể chạy lệnh uv run mcp dev cho file MCP server .py. Lệnh này sẽ khởi chạy một web server ở cổng 6277 — hoặc xin lỗi, 6274 mới là cổng mặc định. Vậy nên tôi sẽ mở địa chỉ đó trong trình duyệt của mình. Đây rồi. Tôi sẽ nhấp vào Connect, sau đó tìm đến mục Resources. Khi đó tôi sẽ liệt kê được tất cả các resource hiện có. Lưu ý rằng khi liệt kê resources ở đây, danh sách sẽ chỉ bao gồm các static resource (resource tĩnh) hoặc direct resource (resource trực tiếp). Vì vậy tôi sẽ chỉ thấy docs://documents. Và tôi có thể liệt kê riêng tất cả các resource template khác nhau của mình. Lúc đó chúng ta sẽ thấy tôi có một resource template.
