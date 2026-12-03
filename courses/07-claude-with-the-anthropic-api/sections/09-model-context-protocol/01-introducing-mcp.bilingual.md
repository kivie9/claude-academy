# 9.1 — Introducing MCP
**Tiêu đề (VI):** Giới thiệu về MCP
- **Khóa học:** Building with the Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287780
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-mcp.en.md`](./01-introducing-mcp.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Model Context Protocol (MCP) is a communication layer that provides Claude with context and tools without requiring you to write a bunch of tedious integration code. Think of it as a way to shift the burden of tool definitions and execution away from your server to specialized MCP servers.

**VI:** Model Context Protocol (MCP) là một lớp giao tiếp giúp cung cấp ngữ cảnh và các công cụ cho Claude mà không đòi hỏi bạn phải viết hàng loạt mã tích hợp rườm rà. Hãy hình dung đây là cách chuyển gánh nặng định nghĩa và thực thi công cụ từ server của bạn sang các MCP server chuyên biệt.

> **EN:**
> When you first encounter MCP, you'll see diagrams showing the basic architecture: an MCP Client (your server) connecting to MCP Servers that contain tools, prompts, and resources. Each MCP server acts as an interface to some outside service.

**VI:** Khi mới tiếp xúc với MCP, bạn sẽ thấy các sơ đồ mô tả kiến trúc cơ bản: một MCP Client (server của bạn) kết nối tới các MCP Server chứa các tool, prompt và resource. Mỗi MCP server đóng vai trò như một giao diện trung gian tới một dịch vụ bên ngoài.

## Understanding MCP Through a Real Example
## Hiểu về MCP qua một ví dụ thực tế

> **EN:**
> Let's say you're building a chat interface where users can ask Claude about their GitHub data. A user might ask "What open pull requests are there across all my repositories?" To answer this, Claude needs tools to access GitHub's API.

**VI:** Giả sử bạn đang xây dựng một giao diện chat nơi người dùng có thể hỏi Claude về dữ liệu GitHub của họ. Một người dùng có thể hỏi: "Có những pull request nào đang mở trên tất cả các repository của tôi?" Để trả lời câu hỏi này, Claude cần các tool để truy cập vào API của GitHub.

> **EN:**
> Without MCP, you'd need to create all the GitHub integration tools yourself. This means writing schemas and functions for every piece of GitHub functionality you want to support.

**VI:** Nếu không có MCP, bạn sẽ phải tự tạo toàn bộ các tool tích hợp GitHub. Điều này đồng nghĩa với việc phải viết schema và hàm cho mọi chức năng của GitHub mà bạn muốn hỗ trợ.

## The Tool Function Problem
## Vấn đề với các hàm tool

> **EN:**
> GitHub has massive functionality - repositories, pull requests, issues, projects, and much more. To build a complete GitHub chatbot, you'd need to author an incredible number of tools:

**VI:** GitHub có lượng chức năng đồ sộ — từ repository, pull request, issue, project cho đến rất nhiều thứ khác. Để xây dựng một chatbot GitHub hoàn chỉnh, bạn sẽ phải tự viết một số lượng tool đáng kinh ngạc:

> **EN:**
> Each tool requires both a schema definition and a function implementation. This represents a lot of code that you have to write, test, and maintain as a developer.

**VI:** Mỗi tool đều đòi hỏi cả phần định nghĩa schema lẫn phần triển khai hàm. Đây là một lượng lớn mã nguồn mà bạn, với tư cách lập trình viên, phải tự viết, kiểm thử và bảo trì.

## How MCP Solves This
## Cách MCP giải quyết vấn đề này

> **EN:**
> MCP shifts the burden of tool definitions and execution from your server to MCP servers. Instead of you writing all those GitHub tools, they're authored and executed inside a dedicated MCP server.

**VI:** MCP chuyển gánh nặng định nghĩa và thực thi tool từ server của bạn sang các MCP server. Thay vì bạn phải tự viết toàn bộ các tool GitHub đó, chúng được xây dựng và thực thi bên trong một MCP server chuyên biệt.

> **EN:**
> The MCP server acts as a wrapper around GitHub's functionality, providing pre-built tools that you can use without having to implement them yourself.

**VI:** MCP server đóng vai trò như một lớp bọc (wrapper) quanh các chức năng của GitHub, cung cấp các tool dựng sẵn để bạn sử dụng mà không cần phải tự triển khai.

> **EN:**
> MCP servers provide access to data or functionality implemented by outside services. They package up complex integrations into reusable components that any application can connect to.

**VI:** Các MCP server cung cấp quyền truy cập vào dữ liệu hoặc chức năng do các dịch vụ bên ngoài triển khai. Chúng đóng gói các tích hợp phức tạp thành những thành phần có thể tái sử dụng mà bất kỳ ứng dụng nào cũng có thể kết nối tới.

## Common Questions About MCP
## Các câu hỏi thường gặp về MCP

### Who Authors MCP Servers?
### Ai là người viết các MCP Server?

> **EN:**
> Anyone can create an MCP server implementation. Often, service providers themselves will make their own official MCP implementations. For example, AWS might release an official MCP server with tools for their various services.

**VI:** Bất kỳ ai cũng có thể tự tạo một bản triển khai MCP server. Thông thường, chính các nhà cung cấp dịch vụ sẽ phát hành MCP server chính thức của riêng họ. Ví dụ, AWS có thể phát hành một MCP server chính thức tích hợp sẵn các công cụ cho nhiều dịch vụ của họ.

### How is MCP Different from Direct API Calls?
### MCP khác gì so với việc gọi trực tiếp API?

> **EN:**
> MCP servers provide tool schemas and functions already defined for you. If you call an API directly, you're responsible for authoring those tool definitions yourself. MCP saves you that implementation work.

**VI:** Các MCP server cung cấp sẵn tool schema và hàm đã được định nghĩa cho bạn. Nếu gọi trực tiếp một API, bạn phải tự chịu trách nhiệm viết các định nghĩa tool đó. MCP giúp bạn tiết kiệm toàn bộ công sức triển khai này.

### Isn't MCP Just Tool Use?
### Chẳng phải MCP chỉ là Tool Use thôi sao?

> **EN:**
> This is a common misconception. MCP servers and tool use are complementary but different concepts. MCP is about who does the work of creating and maintaining the tools. With MCP, someone else has already written the tool functions and schemas for you - they're packaged inside the MCP server.

**VI:** Đây là một hiểu lầm phổ biến. MCP server và tool use là hai khái niệm bổ trợ cho nhau nhưng khác biệt nhau. MCP giải quyết vấn đề ai là người thực hiện công việc tạo và bảo trì các tool. Với MCP, người khác đã viết sẵn các hàm tool và schema cho bạn — chúng được đóng gói bên trong MCP server.

> **EN:**
> The key insight is that MCP servers provide tool schemas and functions already defined for you, eliminating the need to build and maintain complex integrations yourself.

**VI:** Điểm mấu chốt là các MCP server cung cấp sẵn những tool schema và hàm đã được định nghĩa cho bạn, giúp loại bỏ nhu cầu phải tự xây dựng và bảo trì các tích hợp phức tạp.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module, we are going to focus on model context protocol. MCP is a communication layer designed to provide Claude with context and tools without requiring you, the developer, to write a bunch of tedious code. When you first get started with MCP, you will see diagrams that look like this very often. It shows two major elements of MCP, namely the client and the server. The server often contains a number of internal components, named tools, resources, and prompts. And there's a lot of terminology here. So to help you understand all of this, we're going to imagine that we are building a small app and see how MCP fits into it. Our sample app is going to be another chat interface. It's going to allow a user to chat with Claude about their GitHub data.

**VI [00:00]:** Trong học phần này, chúng ta sẽ tập trung vào Model Context Protocol. MCP là một tầng giao tiếp được thiết kế để cung cấp ngữ cảnh và các tool cho Claude mà không đòi hỏi bạn — người lập trình viên — phải viết hàng loạt đoạn mã rườm rà. Khi mới bắt đầu với MCP, bạn sẽ rất thường xuyên thấy những sơ đồ trông như thế này. Sơ đồ thể hiện hai thành phần chính của MCP, đó là client và server. Phần server thường chứa một số thành phần bên trong gọi là tool, resource và prompt. Ở đây có khá nhiều thuật ngữ, vì vậy để giúp bạn hiểu toàn bộ khái niệm này, chúng ta sẽ tưởng tượng rằng mình đang xây dựng một ứng dụng nhỏ và xem MCP khớp vào đó như thế nào. Ứng dụng mẫu của chúng ta sẽ lại là một giao diện chat khác, cho phép người dùng trò chuyện với Claude về dữ liệu GitHub của họ.

> **EN [00:45]:** So if a user asks a question like what open pull request do I have across all my different repositories, the expectation is that Claude is probably going to make use of a tool to reach out to GitHub, access the user's account, and see what open pull requests they have, maybe open repositories or whatever else. The point here is that we would implement this probably by using a set of tools. Now, one thing I want to mention really quickly is that GitHub has a tremendous amount of functionality. There are repositories, pull requests, issues, projects, and tons of other things. So to have a complete GitHub chatbot, we would really have to author a tremendous number of tools. If we wanted to build that sample app, we would be on a hook for authoring all these schemas and all these functions. And this is all code that you and I, as developers, would have to write, test, and maintain. That's a lot of effort, a lot of burden being placed on us. This challenge of making developers maintain a big set of integrations is one of the primary difficulties that model context aims to solve. MCP

**VI [00:45]:** Vì vậy, nếu người dùng hỏi một câu như tôi đang có những pull request nào mở trên tất cả các repository khác nhau của mình, kỳ vọng là Claude có thể sẽ dùng một tool để kết nối tới GitHub, truy cập vào tài khoản của người dùng, và xem họ có những pull request nào đang mở, hoặc các repository đang mở hay bất cứ thông tin nào khác. Điểm mấu chốt ở đây là chúng ta sẽ triển khai tính năng này bằng cách sử dụng một tập hợp các tool. Có một điều tôi muốn nhắc nhanh là GitHub có một lượng chức năng khổng lồ: từ repository, pull request, issue, project cho đến hàng tá thứ khác. Vì thế, để có một chatbot GitHub hoàn chỉnh, chúng ta thực sự phải viết một số lượng tool cực kỳ lớn. Nếu muốn xây dựng ứng dụng mẫu đó, chúng ta sẽ phải gánh trách nhiệm viết toàn bộ các schema và hàm này. Tất cả đều là mã nguồn mà tôi và bạn, với tư cách lập trình viên, phải tự viết, kiểm thử và bảo trì. Đó là rất nhiều công sức, một gánh nặng lớn đặt lên vai chúng ta. Thách thức buộc lập trình viên phải tự bảo trì một tập hợp lớn các tích hợp chính là một trong những khó khăn hàng đầu mà Model Context Protocol hướng tới giải quyết. MCP

> **EN [01:50]:** shifts the burden of defining and running tools from your server to something else called an MCP server. So no longer would you and I have to author this tool right here. Instead, it would be authored and executed somewhere else inside of this MCP server. These MCP servers can really be thought of as like an interface to some outside service. So I might have a GitHub MCP server that provides access to data and functionality provided by specifically GitHub, where essentially wrapping up a ton of functionality around GitHub and placing it into this MCP server in the form of a set of tools. So at this point, we have a very basic understanding of what a MCP server is. It gives us access to a set of tools that exposes functionality related to some outside service. And the benefit here is that you and I do not have to author all these different tool schemas and functions and so on. Now that we have this basic understanding, I want to address some very common questions that a lot of people have when they first learn about MCP servers. So, three common questions that seem to always come up. The first

**VI [01:50]:** chuyển gánh nặng định nghĩa và chạy tool từ server của bạn sang một thứ khác gọi là MCP server. Nhờ vậy, tôi và bạn không còn phải tự viết tool ngay tại đây nữa. Thay vào đó, nó được viết và thực thi ở một nơi khác bên trong MCP server này. Bạn thực sự có thể xem các MCP server giống như một giao diện tới một dịch vụ bên ngoài nào đó. Chẳng hạn, tôi có thể có một GitHub MCP server cung cấp quyền truy cập vào dữ liệu và chức năng do riêng GitHub cung cấp — về cơ bản là gói gọn hàng loạt chức năng xoay quanh GitHub và đưa vào trong MCP server này dưới dạng một tập hợp các tool. Vậy là đến đây, chúng ta đã có cái nhìn rất cơ bản về MCP server là gì. Nó cấp cho chúng ta quyền truy cập vào một tập hợp các tool phơi bày chức năng liên quan đến một dịch vụ bên ngoài. Và lợi ích ở đây là tôi và bạn không phải tự viết tất cả các tool schema và hàm khác nhau đó nữa. Giờ khi đã có hiểu biết cơ bản này, tôi muốn giải đáp một số câu hỏi rất phổ biến mà nhiều người thường có khi mới tìm hiểu về MCP server. Có ba câu hỏi phổ biến dường như lúc nào cũng được đặt ra. Câu hỏi phổ biến

> **EN [02:53]:** common question is, who authors these MCP servers? The answer is anyone. Anyone can make an MCP server implementation. But very often, you'll find that service providers make their own official implementation. So for example, AWS might decide to release their own official MCP server implementation, and inside of it, it might have a wide variety of different tools available for you to use. The second common question is, how is using a MCP server different than just calling a services API directly? Well, as we just saw, if we wanted to call a API directly, such as GitHub, then we would have to author this tool ourselves.

**VI [02:53]:** đầu tiên là: ai là người viết các MCP server này? Câu trả lời là bất kỳ ai. Bất kỳ ai cũng có thể tạo ra một bản triển khai MCP server. Nhưng rất thường xuyên, bạn sẽ thấy các nhà cung cấp dịch vụ tự tạo bản triển khai chính thức của riêng họ. Ví dụ, AWS có thể quyết định phát hành bản triển khai MCP server chính thức của riêng mình, và bên trong đó có sẵn rất nhiều tool khác nhau để bạn sử dụng. Câu hỏi phổ biến thứ hai là: việc dùng một MCP server khác gì so với việc chỉ gọi trực tiếp API của dịch vụ đó? Như chúng ta vừa thấy, nếu muốn gọi trực tiếp một API, chẳng hạn như GitHub, thì chúng ta sẽ phải tự viết tool này.

> **EN [03:33]:** And now we can call GitHub directly. So what did we gain here? Well, all that really changed was we are now having to author the schema ourselves and the function implementation ourselves. So simply by adding in the MCP server, we are saving ourselves a little bit time. The final column question is more of a common criticism that you're going to see people have around MCP. And this criticism is most often coming from people who don't quite understand what MCP is all about. So very often, you will see people saying MCP and tool use are the same thing. Well, as I have just laid out to you, MCP servers and tool use, they are complimentary. They are different things, but they are complimentary. The idea behind MCP is that you do not have to author the tool function and the tool schema. That is something is done for you by someone else and is being wrapped up inside of this MCP server. So at some level, yeah, they're kind of similar because we are talking about tool use in both cases, but MCP servers are really talking about who is doing the actual work. So if you ever see this criticism, again, it's usually because

**VI [03:33]:** Và giờ chúng ta có thể gọi trực tiếp GitHub. Vậy chúng ta được lợi gì ở đây? Thực ra, điểm thay đổi duy nhất là bây giờ chúng ta phải tự viết schema và tự triển khai hàm. Vì vậy, chỉ bằng cách thêm MCP server vào, chúng ta đã tiết kiệm được cho mình khá nhiều thời gian. Câu hỏi phổ biến cuối cùng thực chất giống một lời chỉ trích thường gặp hơn mà bạn sẽ thấy mọi người nhắm vào MCP. Và lời chỉ trích này thường đến từ những người chưa thực sự hiểu rõ bản chất của MCP. Rất nhiều lần bạn sẽ thấy mọi người nói MCP và tool use là cùng một thứ. Nhưng như tôi vừa trình bày với bạn, MCP server và tool use bổ trợ cho nhau. Chúng là hai thứ khác nhau, nhưng bổ sung cho nhau. Ý tưởng đằng sau MCP là bạn không phải tự viết hàm tool và tool schema. Việc đó đã được một ai khác làm sẵn cho bạn và được đóng gói bên trong MCP server này. Vậy nên ở một mức độ nào đó, đúng là chúng hơi giống nhau vì cả hai trường hợp đều nói về tool use, nhưng MCP server thực chất nói về việc ai là người làm phần việc thực tế. Vì thế nếu bạn từng bắt gặp lời chỉ trích này, một lần nữa, nguyên nhân thường là do

> **EN [04:38]:** people don't quite understand what MCP is all about.

**VI [04:38]:** mọi người chưa thực sự hiểu rõ bản chất của MCP là gì.
