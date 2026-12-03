# 8.1 — Introducing MCP
**Tiêu đề (VI):** Giới thiệu về MCP
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276798
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-mcp.en.md`](./01-introducing-mcp.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Model Context Protocol (MCP) is a communication layer that provides Claude with context and tools without requiring you to write a bunch of tedious integration code. Instead of building every tool function yourself, MCP shifts that burden to specialized servers that handle the heavy lifting.

**VI:** Model Context Protocol (MCP) là một lớp giao tiếp cung cấp ngữ cảnh và các tool cho Claude mà không đòi hỏi bạn phải viết hàng tá mã tích hợp tẻ nhạt. Thay vì tự xây dựng từng hàm tool, MCP chuyển gánh nặng đó sang các server chuyên biệt để xử lý phần việc nặng nhọc.

> **EN:**
> When you first encounter MCP, you'll see diagrams showing the basic architecture: an MCP Client (your server) connects to MCP Servers that contain tools, prompts, and resources. Each MCP Server acts as an interface to outside services like GitHub, AWS, or databases.

**VI:** Khi mới tiếp cận MCP, bạn sẽ thấy các sơ đồ mô tả kiến trúc cơ bản: một MCP Client (server của bạn) kết nối tới các MCP Server chứa tools, prompts và resources. Mỗi MCP Server đóng vai trò là giao diện kết nối với các dịch vụ bên ngoài như GitHub, AWS hoặc cơ sở dữ liệu.

## The Problem MCP Solves
## Vấn đề mà MCP giải quyết

> **EN:**
> Let's say you're building a chat interface where users can ask Claude about their GitHub data - questions like "What open pull requests are there across all my repositories?" To handle this without MCP, you'd need to create tools for every GitHub operation you want to support.

**VI:** Giả sử bạn đang xây dựng một giao diện chat nơi người dùng có thể hỏi Claude về dữ liệu GitHub của họ — chẳng hạn những câu hỏi như "Có những pull request nào đang mở trên tất cả các repository của tôi?" Để xử lý việc này mà không dùng MCP, bạn sẽ cần tạo tool cho mọi thao tác GitHub muốn hỗ trợ.

> **EN:**
> GitHub has massive functionality - repositories, pull requests, issues, projects, and much more. Building a complete GitHub integration means authoring an incredible number of tool schemas and functions:

**VI:** GitHub có lượng tính năng đồ sộ — từ repository, pull request, issue, project cho đến nhiều thành phần khác. Xây dựng một tích hợp GitHub hoàn chỉnh đồng nghĩa với việc phải tự viết một số lượng khổng lồ các tool schema và hàm:

> **EN:**
> This creates a lot of code that you have to write, test, and maintain. That's where MCP comes in.

**VI:** Điều này tạo ra rất nhiều mã nguồn mà bạn phải viết, kiểm thử và bảo trì. Đó chính là lúc MCP phát huy tác dụng.

## How MCP Works
## Cách MCP hoạt động

> **EN:**
> MCP shifts the burden of tool definitions and execution from your server to dedicated MCP Servers. Instead of writing all those GitHub tools yourself, you connect to a GitHub MCP Server that already has them implemented.

**VI:** MCP chuyển gánh nặng định nghĩa và thực thi tool từ server của bạn sang các MCP Server chuyên dụng. Thay vì tự viết toàn bộ các tool GitHub đó, bạn chỉ cần kết nối tới một GitHub MCP Server đã cài đặt sẵn chúng.

> **EN:**
> The MCP Server acts as a wrapper around the outside service, providing pre-built tools that Claude can use. You get access to all that GitHub functionality without writing any of the integration code yourself.

**VI:** MCP Server đóng vai trò như một lớp bọc (wrapper) quanh dịch vụ bên ngoài, cung cấp các tool dựng sẵn để Claude sử dụng. Bạn có thể truy cập toàn bộ các tính năng GitHub đó mà không cần tự viết bất kỳ dòng mã tích hợp nào.

## Common Questions
## Các câu hỏi thường gặp

### Who authors MCP Servers?
### Ai là người viết các MCP Server?

> **EN:**
> Anyone can create an MCP Server implementation. Often, service providers themselves will make their own official implementations. For example, AWS might release an official MCP Server with tools for their various services.

**VI:** Ai cũng có thể tạo một bản triển khai MCP Server. Thông thường, chính các nhà cung cấp dịch vụ sẽ tự xây dựng bản triển khai chính thức của họ. Chẳng hạn, AWS có thể phát hành một MCP Server chính thức đi kèm các tool cho nhiều dịch vụ khác nhau của họ.

### How is this different from calling APIs directly?
### Điều này khác gì so với việc gọi API trực tiếp?

> **EN:**
> When you call a service's API directly, you still have to write the tool schemas and function implementations yourself. MCP Servers provide those tool schemas and functions already defined for you, saving you development time.

**VI:** Khi gọi trực tiếp API của một dịch vụ, bạn vẫn phải tự viết các tool schema và phần triển khai hàm. MCP Server cung cấp sẵn những tool schema và hàm đã được định nghĩa cho bạn, giúp tiết kiệm thời gian phát triển.

### Isn't MCP just the same as tool use?
### Chẳng phải MCP cũng giống như tool use sao?

> **EN:**
> This is a common misconception. MCP Servers and tool use are complementary but different concepts. Tool use is about Claude calling functions to accomplish tasks. MCP is about who provides those functions - instead of you writing them, someone else has already implemented them in an MCP Server.

**VI:** Đây là một hiểu lầm phổ biến. MCP Server và tool use là hai khái niệm bổ trợ cho nhau nhưng khác biệt. Tool use nói về việc Claude gọi các hàm để hoàn thành tác vụ. Còn MCP nói về việc ai là người cung cấp các hàm đó — thay vì bạn tự viết, người khác đã triển khai sẵn chúng trong một MCP Server.

> **EN:**
> The key insight is that MCP Servers provide tool schemas and functions already defined for you, while direct tool use requires you to author everything yourself. Both involve Claude using tools, but MCP dramatically reduces the development work required on your end.

**VI:** Điểm cốt lõi cần nhớ là MCP Server cung cấp sẵn các tool schema và hàm đã được định nghĩa cho bạn, trong khi dùng tool use trực tiếp đòi hỏi bạn phải tự viết mọi thứ. Cả hai đều liên quan đến việc Claude sử dụng tool, nhưng MCP giúp giảm đáng kể khối lượng công việc phát triển ở phía bạn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module we are going to focus on model context protocol. MCP is a communication layer designed to provide Claude with context and tools without requiring you, the developer, to write a bunch of tedious code. When you first get started with MCP , you will see diagrams that look like this very often. It shows two major elements of MCP, namely the client and the server. The server often contains a number of internal components named tools, resources, and prompts. Now there's a lot of terminology here, so to help you understand all of this, we're going to imagine that we are building a small app and see how MCP fits into it.

**VI [00:00]:** Trong học phần này, chúng ta sẽ tập trung vào Model Context Protocol. MCP là một lớp giao tiếp được thiết kế để cung cấp ngữ cảnh và các tool cho Claude mà không đòi hỏi bạn, với tư cách là lập trình viên, phải viết hàng tá mã nguồn tẻ nhạt. Khi mới bắt đầu với MCP, bạn sẽ rất thường xuyên thấy những sơ đồ trông như thế này. Nó thể hiện hai thành phần chính của MCP là client và server. Bên trong server thường chứa các thành phần gọi là tools, resources và prompts. Ở đây có khá nhiều thuật ngữ, vì vậy để giúp bạn hiểu toàn bộ bức tranh, chúng ta sẽ cùng hình dung rằng mình đang xây dựng một ứng dụng nhỏ và xem MCP khớp vào đó như thế nào.

> **EN [00:37]:** Our sample app is going to be another chat interface. It's going to allow a user to chat with Claude about their GitHub data. So if a user asks a question like what open pull request do I have across all my different repositories, the expectation is that Claude is probably going to make use of a tool to reach out to GitHub, access the user's account, and see what open pull requests they have, maybe open repositories or whatever else. The point here is that we would implement this probably by using a set of tools. Now one thing I want to mention really quickly is that GitHub has a tremendous amount of functionality. There are repositories, pull requests, issues, projects, and tons of other things. So to have a complete GitHub chatbot, we would really have to author a tremendous number of tools. If we wanted to build that sample app, we would be on the hook for authoring all these schemas and all these functions. And this is all code that you and I, as developers, would have to write, test, and maintain. That's a lot of effort, a lot of burden

**VI [00:37]:** Ứng dụng mẫu của chúng ta sẽ là một giao diện chat nữa. Nó cho phép người dùng trò chuyện với Claude về dữ liệu GitHub của họ. Vì vậy, nếu người dùng đặt câu hỏi kiểu như tôi đang có những pull request nào đang mở trên tất cả các repository khác nhau của mình, kỳ vọng đặt ra là Claude có thể sẽ dùng một tool để kết nối tới GitHub, truy cập vào tài khoản người dùng và kiểm tra các pull request đang mở, có thể là cả các repository đang mở hay những thông tin khác. Điểm mấu chốt ở đây là có lẽ chúng ta sẽ triển khai việc này bằng một tập hợp các tool. Một điều tôi muốn nhắc nhanh là GitHub có lượng tính năng cực kỳ đồ sộ. Có repository, pull request, issue, project và hàng tá thứ khác. Vì thế, để có một chatbot GitHub hoàn chỉnh, chúng ta sẽ phải tự viết một số lượng tool khổng lồ. Nếu muốn xây dựng ứng dụng mẫu đó, chúng ta sẽ phải gánh trách nhiệm viết toàn bộ các schema và hàm này. Và tất cả những phần mã đó đều là thứ mà bạn và tôi, với vai trò lập trình viên, phải viết, kiểm thử và bảo trì. Đó là rất nhiều công sức, một gánh nặng lớn

> **EN [01:39]:** being placed on us. This challenge of making developers maintain a big set of integrations is one of the primary difficulties that model context aims to solve. MCP shifts the burden of defining and running tools from your server to something else called an MCP server. So no longer would you and I have to author this tool right here. Instead, it would be authored and executed somewhere else inside of this MCP server. These MCP servers can really be thought of as like an interface to some outside service. So I might have a GitHub MCP server that provides access to data and functionality provided by specifically GitHub, where essentially wrapping up a ton of functionality around GitHub and placing it into this MCP server in the form of a set of tools.

**VI [01:39]:** đang đè lên vai chúng ta. Thách thức khiến lập trình viên phải bảo trì một tập tích hợp đồ sộ chính là một trong những khó khăn hàng đầu mà Model Context Protocol hướng tới giải quyết. MCP chuyển gánh nặng định nghĩa và vận hành tool từ server của bạn sang một thành phần khác gọi là MCP server. Như vậy, bạn và tôi sẽ không còn phải tự viết tool ngay tại đây nữa. Thay vào đó, nó được viết và thực thi ở một nơi khác, bên trong MCP server này. Bạn có thể hình dung các MCP server giống như một giao diện kết nối với một dịch vụ bên ngoài nào đó. Chẳng hạn, tôi có thể có một GitHub MCP server cung cấp quyền truy cập vào dữ liệu và tính năng riêng của GitHub, về cơ bản là gói gọn hàng loạt tính năng xoay quanh GitHub và đặt chúng vào bên trong MCP server này dưới dạng một tập các tool.

> **EN [02:24]:** So at this point, we have a very basic understanding of what a MCP server is. It gives us access to a set of tools that exposes functionality related to some outside service. And the benefit here is that you and I do not have to author all these different tool schemas and functions and so on. Now that we have this basic understanding, I want to address some very common questions that a lot of people have when they first learn about MCP servers. So three common questions that seem to always come up. The first common question is who authors these MCP servers? And the answer is anyone. Anyone can make an MCP server implementation. But very often, you will find that service providers make their own official implementation. So for example, AWS might decide to release their own official MCP server implementation and inside of it, it might have a wide variety of different tools available for you to use. The second common question is how is using a MCP server different than just calling a services API directly? Well, as we just saw, if we wanted to call a API directly

**VI [02:24]:** Vậy đến đây, chúng ta đã có cái nhìn rất cơ bản về MCP server là gì. Nó cung cấp cho chúng ta quyền truy cập vào một tập hợp tool giúp phơi bày các tính năng liên quan đến một dịch vụ bên ngoài. Và lợi ích ở đây là bạn và tôi không phải tự viết tất cả những tool schema, hàm, v.v. nữa. Khi đã có nền tảng cơ bản này, tôi muốn giải đáp một vài câu hỏi rất phổ biến mà nhiều người thường đặt ra khi mới tìm hiểu về MCP server. Có ba câu hỏi phổ biến dường như lúc nào cũng xuất hiện. Câu hỏi đầu tiên là: ai là người viết các MCP server này? Câu trả lời là bất kỳ ai. Ai cũng có thể tự tạo một bản triển khai MCP server. Tuy nhiên, rất thường xuyên bạn sẽ thấy chính các nhà cung cấp dịch vụ tự làm bản triển khai chính thức của riêng họ. Ví dụ, AWS có thể quyết định phát hành bản triển khai MCP server chính thức của họ, và bên trong đó có rất nhiều loại tool khác nhau sẵn sàng để bạn sử dụng. Câu hỏi phổ biến thứ hai là: việc dùng MCP server khác gì so với việc chỉ gọi trực tiếp API của một dịch vụ? Chà, như chúng ta vừa thấy, nếu muốn gọi trực tiếp một API

> **EN [03:27]:** such as GitHub, then we would have to author this tool ourselves. And now we can call GitHub directly. So what did we gain here? Well, all that really changed was we are now having to author the schema ourselves and the function implementation ourselves . So simply by adding in the MCP server, we are saving ourselves a little bit of time. The final common question is more of a common criticism that you're going to see people have around MCP. And this criticism is most often coming from people who don't quite understand what MCP is all about. So very often, you will see people saying MCP and tool use are the same thing. Well, as I have just laid out to you, MCP servers and tool use, they are complimentary. They are different things, but they are complimentary.

**VI [03:27]:** chẳng hạn như GitHub, thì chúng ta sẽ phải tự viết tool này. Và giờ chúng ta có thể gọi trực tiếp GitHub. Vậy chúng ta được lợi gì ở đây? Thực ra, điểm thay đổi duy nhất là giờ chúng ta phải tự mình viết schema và tự triển khai hàm. Vậy nên chỉ bằng cách đưa thêm MCP server vào, chúng ta đã tiết kiệm được một chút thời gian cho bản thân. Câu hỏi phổ biến cuối cùng thực chất giống một lời chỉ trích thường gặp mà bạn sẽ nghe mọi người nói về MCP. Và lời chỉ trích này thường đến từ những người chưa thực sự hiểu rõ bản chất của MCP. Rất hay có trường hợp mọi người nói rằng MCP và tool use là cùng một thứ. Nhưng như tôi vừa trình bày với bạn, MCP server và tool use bổ trợ cho nhau. Chúng là hai thứ khác nhau, nhưng bổ trợ cho nhau.

> **EN [04:14]:** The idea behind MCP is that you do not have to author the tool function and the tool schema. That is something that is done for you by someone else and is being wrapped up inside of this MCP server. So at some level, yeah, they're kind of similar because we are talking about tool use in both cases. But MCP servers are really talking about who is doing the actual work. So if you ever see this criticism, again, it's usually because people don't quite understand what MCP is all about.

**VI [04:14]:** Ý tưởng đằng sau MCP là bạn không cần phải tự viết hàm tool và tool schema. Việc đó đã được người khác làm thay cho bạn và gói gọn bên trong MCP server này. Vì thế ở một góc độ nào đó, đúng là chúng có nét tương đồng vì cả hai trường hợp đều nói về tool use. Nhưng MCP server thực chất đang nói về việc ai là người trực tiếp làm phần việc đó. Vậy nên nếu bạn có bắt gặp lời chỉ trích này, một lần nữa, thường là do mọi người chưa hiểu rõ MCP thực sự là gì mà thôi.
