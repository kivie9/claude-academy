# 9.11 — MCP review
**Tiêu đề (VI):** Ôn tập MCP
- **Khóa học:** Claude on Google Cloud · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289205
- **Bản tiếng Anh nguyên gốc:** [`11-mcp-review.en.md`](./11-mcp-review.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we've built our MCP server, let's review the three core primitives and understand when to use each one. The key insight is understanding who controls each primitive and what purpose they serve in your application.

**VI:** Giờ khi đã xây dựng xong MCP server, hãy cùng điểm lại ba primitive (thành phần cơ bản) cốt lõi và hiểu khi nào nên dùng từng loại. Điểm mấu chốt là nắm được ai là bên kiểm soát mỗi primitive và chúng phục vụ mục đích gì trong ứng dụng của bạn.

## Tools: Model-Controlled
## Tools: Do model kiểm soát

> **EN:**
> Tools are controlled entirely by Claude. The AI model decides when to call these functions, and the results are used directly by Claude to accomplish tasks.

**VI:** Tools được kiểm soát hoàn toàn bởi Claude. Model AI sẽ tự quyết định khi nào cần gọi các hàm này, và kết quả trả về được Claude sử dụng trực tiếp để hoàn thành tác vụ.

> **EN:**
> Use tools when you want to give Claude additional capabilities. For example, if you ask Claude to calculate the square root of 3 using JavaScript, Claude will automatically decide to use a JavaScript execution tool to provide an accurate answer.

**VI:** Hãy dùng tools khi bạn muốn cung cấp thêm năng lực cho Claude. Ví dụ: nếu bạn yêu cầu Claude tính căn bậc hai của 3 bằng JavaScript, Claude sẽ tự động quyết định sử dụng một tool thực thi JavaScript để đưa ra câu trả lời chính xác.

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
> - Adding context to messages before sending them to Claude

**VI:** - Bổ sung ngữ cảnh vào tin nhắn trước khi gửi tới Claude

> **EN:**
> - Displaying lists of available documents or files

**VI:** - Hiển thị danh sách các tài liệu hoặc tệp tin hiện có

> **EN:**
> In our project, we used resources to fetch autocomplete suggestions and to augment prompts with additional context.

**VI:** Trong dự án của chúng ta, chúng ta đã dùng resources để lấy các gợi ý tự động hoàn thành (autocomplete) và bổ sung thêm ngữ cảnh cho prompt.

## Prompts: User-Controlled
## Prompts: Do người dùng kiểm soát

> **EN:**
> Prompts are triggered by user actions. Users decide when to run these predefined workflows through UI interactions like button clicks, menu selections, or slash commands.

**VI:** Prompts được kích hoạt bởi thao tác của người dùng. Người dùng quyết định khi nào chạy các quy trình (workflow) định sẵn này thông qua tương tác UI như nhấn nút, chọn từ menu, hoặc gõ slash command.

> **EN:**
> Use prompts for workflows that users should be able to trigger on demand. These are perfect for:

**VI:** Hãy dùng prompts cho các luồng công việc mà người dùng có thể chủ động kích hoạt theo nhu cầu. Chúng rất phù hợp cho:

> **EN:**
> - Predefined conversation starters

**VI:** - Các mẫu câu mở đầu hội thoại được định nghĩa sẵn

> **EN:**
> - Common task templates

**VI:** - Các mẫu tác vụ phổ biến

> **EN:**
> - Specialized workflows optimized for specific use cases

**VI:** - Các luồng công việc chuyên biệt được tối ưu cho những trường hợp sử dụng cụ thể

## Real-World Examples
## Ví dụ thực tế

> **EN:**
> You can see all three primitives in action on Claude's official interface. The conversation starter buttons below the chat input are examples of prompts - user-controlled workflows that begin predefined interactions.

**VI:** Bạn có thể thấy cả ba primitive này hoạt động ngay trên giao diện chính thức của Claude. Các nút gợi ý mở đầu hội thoại bên dưới ô nhập chat là ví dụ về prompts — những luồng công việc do người dùng kiểm soát để bắt đầu các tương tác đã được định nghĩa sẵn.

> **EN:**
> The "Add from Google Drive" option demonstrates resources in action. When you click this button, the application fetches a list of your documents and displays them in the UI. This is app-controlled behavior that serves the interface.

**VI:** Tùy chọn "Add from Google Drive" (Thêm từ Google Drive) minh họa cách resources hoạt động. Khi bạn nhấp vào nút này, ứng dụng sẽ lấy danh sách tài liệu của bạn và hiển thị chúng trên UI. Đây là hành vi do ứng dụng kiểm soát nhằm phục vụ giao diện.

> **EN:**
> When you ask Claude to perform calculations or execute code, you're seeing tools at work. Claude automatically decides to use available tools like JavaScript execution to provide accurate results.

**VI:** Khi bạn yêu cầu Claude thực hiện phép tính hoặc chạy mã nguồn, đó là lúc tools phát huy tác dụng. Claude tự động quyết định sử dụng các tool sẵn có như thực thi JavaScript để trả về kết quả chính xác.

## Choosing the Right Primitive
## Lựa chọn thành phần phù hợp

> **EN:**
> Here's a quick decision guide:

**VI:** Dưới đây là hướng dẫn chọn nhanh:

> **EN:**
> - Need to extend Claude's capabilities? Use tools

**VI:** - Cần mở rộng khả năng cho Claude? Hãy dùng tools

> **EN:**
> - Need data for your app's UI or context? Use resources

**VI:** - Cần dữ liệu cho UI hoặc ngữ cảnh của ứng dụng? Hãy dùng resources

> **EN:**
> - Want to offer predefined workflows to users? Use prompts

**VI:** - Muốn cung cấp các luồng công việc định nghĩa sẵn cho người dùng? Hãy dùng prompts

> **EN:**
> Remember, these are high-level guidelines to help you choose the right approach for your specific needs. Each primitive serves a different part of your application ecosystem - tools serve the model, resources serve your app, and prompts serve your users.

**VI:** Hãy nhớ rằng đây là những nguyên tắc tổng quát giúp bạn chọn hướng tiếp cận phù hợp cho nhu cầu cụ thể của mình. Mỗi primitive phục vụ một phần khác nhau trong hệ sinh thái ứng dụng của bạn — tools phục vụ mô hình, resources phục vụ ứng dụng, và prompts phục vụ người dùng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We are all done with our project, but before we move on, I want to do a quick recap on the three server primitives that we learned about. So tools, resources, and prompts. In particular, I want to highlight something interesting about each of these. Namely, what part of an app is really responsible for running each? In other words, in a typical application, who is really running each of these things and who benefits from them? Well, we would say that tools are model controlled. This means that Claude alone is really responsible for deciding when to run a given tool. Resources are app controlled. In other words, some code running inside of your app is going to decide that it needs some data provided by a resource. It will be your app's code that decides to execute a resource and use the return data in some way, maybe by using that data in the UI or something like that. In our case, we fetch a resource and then use that data inside the UI to provide a list of autocomplete options. We also fetch a resource to augment a prompt. Both of those things were really application-related code that was authored by you and I to

**VI [00:00]:** Chúng ta đã hoàn thành dự án rồi, nhưng trước khi đi tiếp, tôi muốn ôn lại nhanh ba server primitive (thành phần cơ bản của máy chủ) mà chúng ta vừa học: tools, resources và prompts. Đặc biệt, tôi muốn nhấn mạnh một điểm thú vị về từng thành phần này. Cụ thể là: phần nào của ứng dụng thực sự chịu trách nhiệm chạy từng thành phần? Nói cách khác, trong một ứng dụng điển hình, ai là người thực sự kích hoạt từng thứ này và ai là người hưởng lợi từ chúng? Trước hết, ta có thể nói rằng tools được kiểm soát bởi model (model-controlled). Điều này có nghĩa là chỉ mình Claude chịu trách nhiệm quyết định khi nào cần chạy một tool nhất định. Resources lại được kiểm soát bởi ứng dụng (app-controlled). Nói cách khác, một đoạn mã chạy bên trong ứng dụng của bạn sẽ quyết định rằng nó cần một số dữ liệu do resource cung cấp. Chính mã nguồn ứng dụng của bạn sẽ quyết định thực thi resource và sử dụng dữ liệu trả về theo một cách nào đó, chẳng hạn như hiển thị dữ liệu đó trên UI. Trong trường hợp của chúng ta, ta truy xuất một resource rồi dùng dữ liệu đó trong UI để cung cấp danh sách các tùy chọn tự động hoàn thành (autocomplete). Ta cũng truy xuất một resource để bổ sung ngữ cảnh cho prompt. Cả hai việc đó đều thực chất là mã nguồn phía ứng dụng do bạn và tôi viết ra để

> **EN [01:02]:** put together. And finally, prompts are really user-controlled. So a user decides when a prompt is going to run. A user might start the invocation of a prompt by clicking on some UI element, like a button or a menu option, or they might make use of a slash command, which is what we did. The reason I highlight what is controlling each of these is to give you some idea of their purpose. So if you ever need to add capabilities to Claude, you're probably going to want to look at implementing some tools inside of your MCP server or consuming some server's tools through your MCP client. If you ever want to get some data into your app for the purposes of showing content in UI or something similar, then you probably want to use a resource. And if you ever want to implement some kind of predefined workflow, you probably want to look at prompts. Now you can see examples of all these ideas inside of the official Claude interface at Claude.ai. So here's what it currently looks like for me. You'll notice that underneath the main chat input are some buttons right here. If

**VI [01:02]:** kết nối mọi thứ lại với nhau. Và cuối cùng, prompts thực chất được kiểm soát bởi người dùng (user-controlled). Tức là người dùng sẽ quyết định khi nào một prompt được chạy. Người dùng có thể bắt đầu gọi một prompt bằng cách nhấp vào một thành phần UI nào đó, như nút bấm hay tùy chọn trong menu, hoặc sử dụng một slash command — giống như cách chúng ta đã làm. Lý do tôi nhấn mạnh yếu tố kiểm soát từng thành phần này là để giúp bạn hình dung rõ mục đích của chúng. Vì vậy, nếu bạn cần bổ sung khả năng cho Claude, có thể bạn sẽ muốn triển khai một số tools bên trong MCP server của mình hoặc sử dụng tools từ một server khác thông qua MCP client. Nếu bạn muốn đưa dữ liệu vào ứng dụng để hiển thị nội dung trên UI hoặc các mục đích tương tự, có thể bạn nên dùng resource. Còn nếu bạn muốn triển khai một quy trình làm việc định sẵn (predefined workflow), có thể bạn sẽ muốn tìm đến prompts. Bạn có thể thấy ví dụ cho tất cả những ý tưởng này ngay trong giao diện chính thức của Claude tại Claude.ai. Đây là giao diện hiện tại trên màn hình của tôi. Bạn sẽ để ý thấy ngay bên dưới ô nhập chat chính có một vài nút bấm ở đây. Nếu

> **EN [02:05]:** I click on one, and then click on one of these examples, you'll see that I immediately dove into a chat. So this was a user-controlled action. I, as the user, decided to start off this particular workflow, and I'm making use of a prompt that was probably already written ahead of time and probably has been optimized in some way. So to implement that list of buttons right there, we would probably want to put together a series of different prompts inside of an MCP server. Likewise, if I go back and maybe click on this little tab right here, the plus button, you'll notice that I have an add from Google Drive button. Now, I'm not going to click on it because it's going to show some of my internal documents. But if I click on that button, I'm going to see some documents that I can add into this chat as some context.

**VI [02:05]:** tôi nhấp vào một nút, rồi nhấp tiếp vào một trong các ví dụ này, bạn sẽ thấy tôi được đưa thẳng vào một cuộc trò chuyện. Đây chính là một hành động do người dùng kiểm soát. Với tư cách là người dùng, tôi đã quyết định khởi chạy quy trình cụ thể này và đang sử dụng một prompt có lẽ đã được viết sẵn từ trước cũng như đã được tối ưu hóa theo cách nào đó. Vì vậy, để triển khai danh sách các nút bấm ngay tại đây, có thể chúng ta sẽ muốn xây dựng một loạt prompts khác nhau bên trong một MCP server. Tương tự, nếu tôi quay lại và nhấp vào thẻ nhỏ ở đây — nút dấu cộng — bạn sẽ thấy tôi có nút thêm từ Google Drive. Tôi sẽ không nhấp vào đó vì nó sẽ hiển thị một số tài liệu nội bộ của tôi. Nhưng nếu nhấp vào nút đó, tôi sẽ thấy một số tài liệu mà mình có thể thêm vào cuộc trò chuyện này làm context.

> **EN [02:48]:** Knowing what documents to actually render in that list, and then whenever I click on one, automatically injecting its contents into the context of this chat, that is all application-related code. So it is solely the application that needs to know the list of documents to render here. And that's, again, specifically UI-related elements. So to implement that listing of documents from Google Drive, I would probably look at implementing a resource inside of an MCP server. And then, finally, if I enter in a message to this chat of something like, what is squared three use JavaScript to calculate the value and send it off, I'm clearly expecting Claude to somehow execute some JavaScript code, which would likely be done through the use of a tool. In this case, the decision to use a tool was 100% model controlled. It is the model that decided to use some JavaScript tool execution. To implement something like this inside of an MCP server, we'd likely want to, you guessed it, provide a tool.

**VI [02:48]:** Việc xác định cần hiển thị những tài liệu nào trong danh sách đó, rồi mỗi khi tôi nhấp vào một tài liệu thì tự động chèn nội dung của nó vào ngữ cảnh của cuộc trò chuyện này — tất cả đều là mã nguồn phía ứng dụng. Vì vậy, chỉ có ứng dụng mới cần biết danh sách tài liệu cần hiển thị ở đây. Và một lần nữa, đây là những thành phần liên quan trực tiếp đến UI. Do đó, để triển khai tính năng liệt kê tài liệu từ Google Drive, tôi có thể sẽ cân nhắc cài đặt một resource bên trong MCP server. Cuối cùng, nếu tôi nhập vào khung chat một tin nhắn kiểu như 3 bình phương là bao nhiêu, hãy dùng JavaScript để tính giá trị rồi gửi đi, rõ ràng tôi đang kỳ vọng Claude thực thi một đoạn mã JavaScript theo cách nào đó, và việc này nhiều khả năng sẽ thông qua một tool. Trong trường hợp này, quyết định dùng tool hoàn toàn do mô hình kiểm soát. Chính mô hình là bên đã quyết định sử dụng một tool thực thi JavaScript. Để triển khai một tính năng như vậy bên trong MCP server, đúng như bạn đoán, chúng ta sẽ muốn cung cấp một tool.

> **EN [03:45]:** So in total, that's our three different server primitives. And each one is really intended to be used by a different portion of your overall application. So we got tools which are generally going to serve your model, resources, which are generally going to serve your app, and prompts which are going to serve your users. And once again, these are high level guidelines. And the only reason I mentioned them is to just give you a sense of when you should use each of these primitives, depending upon what you are trying to put together.

**VI [03:45]:** Tóm lại, đó là ba server primitive khác nhau của chúng ta. Và mỗi loại thực sự được thiết kế để phục vụ một phần riêng biệt trong tổng thể ứng dụng của bạn. Chúng ta có tools nhìn chung sẽ phục vụ mô hình, resources nhìn chung sẽ phục vụ ứng dụng, và prompts sẽ phục vụ người dùng. Một lần nữa, đây là những nguyên tắc ở mức tổng quát. Lý do tôi đề cập đến chúng là để giúp bạn hình dung rõ hơn khi nào nên dùng từng primitive này, tùy thuộc vào thứ bạn đang xây dựng.
