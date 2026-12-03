# 8.11 — MCP review
**Tiêu đề (VI):** Ôn tập MCP
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276794
- **Bản tiếng Anh nguyên gốc:** [`11-mcp-review.en.md`](./11-mcp-review.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we've built our MCP server, let's recap the three core server primitives and understand when to use each one. The key insight is that each primitive is controlled by a different part of your application stack.

**VI:** Giờ đây khi bạn đã xây dựng xong MCP server, hãy cùng điểm lại ba primitive (thành phần cơ bản) cốt lõi của server và tìm hiểu khi nào nên dùng từng loại. Điểm mấu chốt cần nhớ là mỗi primitive được điều khiển bởi một thành phần khác nhau trong kiến trúc ứng dụng của bạn.

## Tools: Model-Controlled
## Tools: Do model kiểm soát

> **EN:**
> Tools are controlled entirely by Claude. The AI model decides when to call these functions, and the results are used directly by Claude to accomplish tasks.

**VI:** Tools được kiểm soát hoàn toàn bởi Claude. Model AI sẽ tự quyết định khi nào cần gọi các hàm này, và kết quả trả về được Claude sử dụng trực tiếp để hoàn thành tác vụ.

> **EN:**
> Use tools when you want to give Claude additional capabilities. For example, if you ask Claude to calculate the square root of 3 using JavaScript, Claude will automatically decide to use a JavaScript execution tool to provide the answer.

**VI:** Hãy sử dụng tools khi bạn muốn bổ sung thêm khả năng cho Claude. Ví dụ, nếu bạn yêu cầu Claude tính căn bậc hai của 3 bằng JavaScript, Claude sẽ tự động quyết định gọi một tool thực thi JavaScript để đưa ra câu trả lời.

> **EN:**
> The decision to use the tool was 100% model-controlled - Claude recognized it needed to execute code and chose the appropriate tool without any prompting from the application or user.

**VI:** Quyết định sử dụng tool hoàn toàn do mô hình điều khiển (model-controlled) — Claude tự nhận thấy mình cần thực thi mã nguồn và chọn tool phù hợp mà không cần bất kỳ chỉ dẫn nào từ ứng dụng hay người dùng.

## Resources: App-Controlled
## Resources: Do ứng dụng kiểm soát

> **EN:**
> Resources are controlled by your application code. Your app decides when to fetch resource data and how to use it, typically for UI purposes or to add context to conversations.

**VI:** Resources được điều khiển bởi mã nguồn ứng dụng của bạn. Ứng dụng quyết định khi nào cần lấy dữ liệu từ resource và sử dụng dữ liệu đó như thế nào, thường là phục vụ cho giao diện người dùng (UI) hoặc bổ sung ngữ cảnh cho cuộc hội thoại.

> **EN:**
> Use resources when you need to get data into your app. Common examples include:

**VI:** Hãy sử dụng resources khi bạn cần đưa dữ liệu vào ứng dụng của mình. Các ví dụ phổ biến bao gồm:

> **EN:**
> - Populating autocomplete options in your UI

**VI:** - Điền các tùy chọn tự động hoàn thành (autocomplete) trong UI

> **EN:**
> - Fetching documents to display in a file picker

**VI:** - Lấy danh sách tài liệu để hiển thị trong trình chọn tệp

> **EN:**
> - Adding context to messages before sending them to Claude

**VI:** - Bổ sung ngữ cảnh vào tin nhắn trước khi gửi tới Claude

> **EN:**
> In Claude's web interface, the "Add from Google Drive" feature demonstrates this perfectly. The application fetches a list of available documents and displays them in the UI, then injects the selected document's content into the chat context.

**VI:** Trên giao diện web của Claude, tính năng "Add from Google Drive" thể hiện rất rõ điều này. Ứng dụng lấy danh sách các tài liệu hiện có để hiển thị trên UI, sau đó chèn nội dung của tài liệu được chọn vào ngữ cảnh cuộc trò chuyện.

## Prompts: User-Controlled
## Prompts: Do người dùng kiểm soát

> **EN:**
> Prompts are controlled by users. They decide when to trigger these predefined workflows through direct actions like clicking buttons, selecting menu options, or using slash commands.

**VI:** Prompts được điều khiển bởi người dùng. Họ quyết định thời điểm kích hoạt các quy trình làm việc (workflow) được định nghĩa sẵn thông qua các thao tác trực tiếp như nhấp nút, chọn mục trong menu hoặc sử dụng slash command.

> **EN:**
> Use prompts when you want to implement predefined workflows that users can easily access. In Claude's interface, you'll see workflow buttons below the chat input that let users quickly start common tasks like writing, learning, or coding.

**VI:** Hãy sử dụng prompts khi bạn muốn triển khai các quy trình làm việc định sẵn để người dùng dễ dàng truy cập. Trên giao diện của Claude, bạn sẽ thấy các nút quy trình ngay bên dưới ô nhập chat giúp người dùng nhanh chóng bắt đầu các tác vụ quen thuộc như viết lách, học tập hoặc lập trình.

## Choosing the Right Primitive
## Lựa chọn thành phần phù hợp

> **EN:**
> When building your MCP server, think about who needs to control each piece of functionality:

**VI:** Khi xây dựng MCP server, hãy cân nhắc xem ai là người cần điều khiển từng phần chức năng:

> **EN:**
> - Need to extend Claude's capabilities? Use tools

**VI:** - Cần mở rộng khả năng cho Claude? Hãy dùng tools

> **EN:**
> - Need to get data into your app's UI? Use resources

**VI:** - Cần đưa dữ liệu vào UI của ứng dụng? Hãy dùng resources

> **EN:**
> - Need to offer users predefined workflows? Use prompts

**VI:** - Cần cung cấp cho người dùng các quy trình định sẵn? Hãy dùng prompts

> **EN:**
> These are high-level guidelines to help you choose the right primitive based on your specific use case. Each serves a different part of the application stack - tools serve the model, resources serve the app, and prompts serve the users.

**VI:** Đây là những nguyên tắc tổng quát giúp bạn lựa chọn đúng primitive dựa trên trường hợp sử dụng cụ thể của mình. Mỗi loại phục vụ một tầng khác nhau trong kiến trúc ứng dụng: tools phục vụ mô hình, resources phục vụ ứng dụng và prompts phục vụ người dùng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We are all done with our project, but before we move on, I want to do a quick recap on the three server primitives that we learned about, so tools, resources, and props. In particular, I want to highlight something interesting about each of these, namely, what part of an app is really responsible for running each? In other words, in a typical application, who is really running each of these things and who benefits from them? Well, we would say that tools are model-controlled. This means that Claude alone is really responsible for deciding when to run a given tool. Resources are app-controlled, in other words, some code running inside of your app is going to decide that it needs some data provided by a resource.

**VI [00:00]:** Chúng ta đã hoàn thành xong dự án của mình, nhưng trước khi chuyển sang phần tiếp theo, tôi muốn điểm lại nhanh ba primitive của server mà chúng ta đã học: tools, resources và prompts. Cụ thể, tôi muốn nhấn mạnh một điểm thú vị ở mỗi thành phần này, đó là phần nào trong ứng dụng thực sự chịu trách nhiệm chạy từng thành phần? Nói cách khác, trong một ứng dụng thông thường, ai thực sự là người vận hành chúng và ai là đối tượng hưởng lợi từ chúng? Trước hết, tools được điều khiển bởi mô hình (model-controlled). Điều này có nghĩa là chính Claude chịu trách nhiệm hoàn toàn trong việc quyết định khi nào cần chạy một tool cụ thể. Còn resources được điều khiển bởi ứng dụng (app-controlled), tức là một đoạn mã chạy bên trong ứng dụng của bạn sẽ quyết định khi nào cần dữ liệu do một resource cung cấp.

> **EN [00:38]:** It will be your app's code that decides to execute a resource and use the return data in some way, maybe by using that data in the UI or something like that. In our case, we fetched a resource and then used that data inside the UI to provide a list of auto-complete options. We also fetched a resource to augment a prompt, both those things were really application-related code that was authored by you and I to put together. And finally, prompts are really user-controlled, so a user decides when a prompt is going to run. A user might start the invocation of a prompt by clicking on some UI element, like a button or a menu option, or they might make use of a slash command, which is what we did.

**VI [00:38]:** Chính mã nguồn ứng dụng của bạn sẽ quyết định gọi một resource và sử dụng dữ liệu trả về theo cách nào đó, chẳng hạn như hiển thị dữ liệu đó trên UI. Trong dự án của chúng ta, chúng ta đã lấy một resource rồi dùng dữ liệu đó trong UI để cung cấp danh sách các tùy chọn tự động hoàn thành (autocomplete). Chúng ta cũng lấy một resource để bổ sung cho một prompt; cả hai việc đó đều nằm trong phần mã ứng dụng do chính chúng ta viết và ghép nối lại. Và cuối cùng, prompts được điều khiển bởi người dùng (user-controlled), tức là người dùng quyết định khi nào một prompt sẽ chạy. Người dùng có thể kích hoạt prompt bằng cách nhấp vào một thành phần trên UI, như nút bấm hay mục menu, hoặc sử dụng một slash command, giống như cách chúng ta đã làm.

> **EN [01:20]:** The reason I highlight what is controlling each of these is to give you some idea of their purpose. So if you ever need to add capabilities to Claude, you're probably going to want to look at implementing some tools inside of your MCP server or consuming some server's tools through your MCP client. If you ever want to get some data into your app for the purposes of showing content in the UI or something similar, then you probably want to use a resource. And if you ever want to implement some kind of predefined workflow, you probably want to look at prompts. Now, you can see examples of all these ideas inside of the official Claude interface at Claude.ai.

**VI [01:20]:** Lý do tôi nhấn mạnh yếu tố điều khiển từng thành phần này là để giúp bạn hình dung rõ mục đích sử dụng của chúng. Vì vậy, nếu bạn cần bổ sung khả năng cho Claude, rất có thể bạn sẽ muốn triển khai các tools bên trong MCP server của mình hoặc sử dụng tools từ một server khác thông qua MCP client. Nếu bạn muốn đưa dữ liệu vào ứng dụng để hiển thị nội dung trên UI hoặc các mục đích tương tự, thì bạn nên dùng resource. Và nếu bạn muốn triển khai một dạng quy trình làm việc định sẵn, hãy nghĩ đến prompts. Giờ đây, bạn có thể thấy ví dụ thực tế của tất cả những ý tưởng này ngay trong giao diện chính thức của Claude tại Claude.ai.

> **EN [01:58]:** So here's what it currently looks like for me. You'll notice that underneath the main chat input are some buttons right here. If I click on one and then click on one of these examples, you'll see that I immediately dive into a chat. So this was a user controlled action. I, as the user, decided to start up this particular workflow and I'm making use of a prompt that was probably already written ahead of time and probably has been optimized in some way. So to implement that list of buttons right there, we would probably want to put together a series of different prompts inside of a MCP server. Likewise, if I go back and maybe click on this little tab right here, the plus button, you'll notice that I have a add from Google Drive button.

**VI [01:58]:** Đây là giao diện hiện tại mà tôi đang thấy. Bạn sẽ để ý ngay bên dưới ô nhập chat chính có một số nút ở đây. Nếu tôi nhấp vào một nút rồi chọn một trong các ví dụ này, bạn sẽ thấy tôi được đưa ngay vào một cuộc trò chuyện. Đây chính là một thao tác do người dùng điều khiển. Tôi, với tư cách người dùng, đã quyết định khởi chạy quy trình cụ thể này và đang sử dụng một prompt có lẽ đã được viết sẵn từ trước và được tối ưu hóa theo cách nào đó. Vì vậy, để triển khai danh sách các nút đó, chúng ta có thể xây dựng một loạt prompts khác nhau bên trong MCP server. Tương tự, nếu tôi quay lại và nhấp vào thẻ nhỏ ở đây — nút dấu cộng — bạn sẽ thấy tôi có một nút thêm từ Google Drive.

> **EN [02:39]:** Now, I'm not going to click on it because it's going to show some of my internal documents. But if I click on that button, I'm going to see some documents that I can add into this chat as some context knowing what documents to actually render in that list. And then whenever I click on one, automatically injecting its contents into the context of this chat, that is all application related code. So it is solely the application that needs to know the list of documents to render here. And that's, again, specifically UI related elements. So to implement that listing of documents from Google Drive, I would probably look at implementing a resource inside of a MCP server. And then finally, if I enter in a message to this chat of something like what is square root three, use JavaScript to calculate the value and send it off.

**VI [02:39]:** Tôi sẽ không nhấp vào đó vì nó sẽ hiển thị một số tài liệu nội bộ của tôi. Nhưng nếu nhấp vào nút đó, tôi sẽ thấy các tài liệu mà mình có thể thêm vào cuộc trò chuyện này làm ngữ cảnh. Việc biết cần hiển thị những tài liệu nào trong danh sách đó, rồi mỗi khi tôi nhấp vào một tài liệu thì tự động chèn nội dung của nó vào ngữ cảnh cuộc trò chuyện, tất cả đều là mã nguồn của ứng dụng. Chỉ có ứng dụng mới cần biết danh sách tài liệu để hiển thị ở đây, và một lần nữa, đây là những thành phần gắn trực tiếp với UI. Vì thế, để triển khai phần liệt kê tài liệu từ Google Drive đó, tôi sẽ nghĩ đến việc cài đặt một resource bên trong MCP server. Cuối cùng, giả sử tôi nhập một tin nhắn vào cuộc trò chuyện kiểu như: căn bậc hai của 3 là bao nhiêu, hãy dùng JavaScript để tính giá trị đó, rồi gửi đi.

> **EN [03:22]:** I'm clearly expecting Claude to somehow execute some JavaScript code, which would likely be done through the use of a tool. In this case, the decision to use a tool was 100% model controlled. It is the model that decided to use some JavaScript tool execution. To implement something like this inside of a MCP server, we'd likely want to, you guessed it, provide a tool. So in total, that's our three different server primitives. And each one is really intended to be used by a different portion of your overall application. So we got tools which are generally going to serve your model, resources, which are generally going to serve your app and prompts, which are going to serve your users.

**VI [03:22]:** Rõ ràng tôi đang kỳ vọng Claude sẽ thực thi một đoạn mã JavaScript nào đó, việc này nhiều khả năng được thực hiện thông qua một tool. Trong trường hợp này, quyết định dùng tool hoàn toàn do mô hình điều khiển (model-controlled). Chính mô hình đã quyết định sử dụng một tool thực thi JavaScript. Để triển khai tính năng tương tự trong một MCP server, đúng như bạn đoán đấy, chúng ta sẽ cung cấp một tool. Như vậy, tổng cộng chúng ta có ba server primitive khác nhau, và mỗi loại được thiết kế để phục vụ một phần riêng biệt trong tổng thể ứng dụng của bạn: tools thường phục vụ mô hình, resources thường phục vụ ứng dụng và prompts phục vụ người dùng.

> **EN [04:02]:** And once again, these are high level guidelines. And the only reason I mention them is to just give you a sense of when you should use each of these primitives, depending upon what you are trying to put together.

**VI [04:02]:** Và một lần nữa, đây chỉ là những hướng dẫn ở mức tổng quan. Lý do tôi đề cập đến chúng chỉ là để giúp bạn hình dung khi nào nên sử dụng từng primitive tùy thuộc vào giải pháp mà bạn đang xây dựng.
