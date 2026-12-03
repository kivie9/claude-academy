# 5.1 — Introducing tool use
**Tiêu đề (VI):** Giới thiệu về tool use
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276756
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-tool-use.en.md`](./01-introducing-tool-use.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Tools allow Claude to access information from the outside world, solving one of its key limitations. By default, Claude only has access to information it was trained on, which means it can't provide current information like today's weather or recent news.

**VI:** Các tool cho phép Claude truy cập thông tin từ thế giới bên ngoài, giúp giải quyết một trong những hạn chế cốt lõi của nó. Mặc định, Claude chỉ có thể tiếp cận lượng thông tin mà nó đã được huấn luyện trước đó, đồng nghĩa với việc nó không thể cung cấp các thông tin thời sự như thời tiết hôm nay hay tin tức mới nhất.

> **EN:**
> When a user asks "What's the weather in San Francisco, California?" Claude will typically respond with "I'm sorry, but I don't have access to up-to-date weather information." Tools fix this problem by creating a bridge between Claude and external data sources.

**VI:** Khi người dùng hỏi "Thời tiết ở San Francisco, California thế nào?", Claude thường sẽ trả lời là "Tôi xin lỗi, nhưng tôi không có quyền truy cập vào thông tin thời tiết cập nhật." Các tool khắc phục vấn đề này bằng cách tạo ra cầu nối giữa Claude và các nguồn dữ liệu bên ngoài.

## How Tool Use Works
## Cách thức hoạt động của Tool Use

> **EN:**
> The tool use process follows a specific flow that involves multiple back-and-forth communications between your server and Claude:

**VI:** Quy trình tool use tuân theo một luồng xử lý cụ thể gồm nhiều lượt trao đổi qua lại giữa server của bạn và Claude:

> **EN:**
> - Initial Request: You send Claude a question along with instructions on how to get extra data

**VI:** - Yêu cầu ban đầu (Initial Request): Bạn gửi cho Claude một câu hỏi kèm theo hướng dẫn về cách lấy thêm dữ liệu

> **EN:**
> - Tool Request: Claude analyzes the question and asks for specific external data it needs

**VI:** - Yêu cầu dùng tool (Tool Request): Claude phân tích câu hỏi và yêu cầu dữ liệu bên ngoài cụ thể mà nó cần

> **EN:**
> - Data Retrieval: Your server runs code to fetch the requested information

**VI:** - Truy xuất dữ liệu (Data Retrieval): Server của bạn chạy mã để lấy thông tin được yêu cầu

> **EN:**
> - Final Response: Claude uses the external data to provide a complete, informed answer

**VI:** - Phản hồi cuối cùng (Final Response): Claude sử dụng dữ liệu bên ngoài đó để đưa ra câu trả lời đầy đủ và chính xác hơn

## Weather Example in Practice
## Ví dụ thực tế về thời tiết

> **EN:**
> Here's how the tool use flow works for a weather query:

**VI:** Dưới đây là cách luồng tool use hoạt động đối với một truy vấn thời tiết:

> **EN:**
> When a user asks about weather, you include details on how to retrieve current weather data in your initial request to Claude. Claude recognizes it needs current weather information and asks your server to get it. Your server calls a weather API, retrieves the live data, and sends it back to Claude. Finally, Claude combines the original question with the fresh weather data to provide an accurate, current response.

**VI:** Khi người dùng hỏi về thời tiết, bạn đính kèm thông tin chi tiết về cách truy xuất dữ liệu thời tiết hiện tại vào yêu cầu ban đầu gửi cho Claude. Claude nhận ra rằng nó cần thông tin thời tiết hiện tại và yêu cầu server của bạn lấy dữ liệu đó. Server của bạn gọi một API thời tiết, lấy dữ liệu trực tiếp và gửi lại cho Claude. Cuối cùng, Claude kết hợp câu hỏi ban đầu với dữ liệu thời tiết mới nhận được để đưa ra phản hồi chính xác và cập nhật.

## Implementation Challenges
## Những thách thức khi triển khai

> **EN:**
> Tool use can feel confusing because there's a disconnect between the logical flow and how you actually write the code. The implementation doesn't follow the same order as the conceptual steps:

**VI:** Tool use đôi khi có thể gây bối rối vì có sự lệch pha giữa luồng logic và cách bạn thực sự viết code. Quá trình triển khai không diễn ra theo đúng thứ tự của các bước về mặt khái niệm:

> **EN:**
> In practice, you often need to:

**VI:** Trên thực tế, bạn thường cần phải:

> **EN:**
> - Write the tool function first

**VI:** - Viết hàm tool trước

> **EN:**
> - Create a JSON schema specification

**VI:** - Tạo đặc tả JSON schema

> **EN:**
> - Handle the ToolUse and ToolResult parts

**VI:** - Xử lý các phần ToolUse và ToolResult

> **EN:**
> - Include the schema with your request

**VI:** - Đính kèm schema vào yêu cầu của bạn

> **EN:**
> This jumping around between different parts of the implementation is why tool use initially seems complex. The key is understanding that each step in the logical flow requires specific code components that you'll build in a different order than they execute.

**VI:** Việc nhảy qua lại giữa các phần khác nhau trong quá trình triển khai chính là lý do khiến tool use ban đầu có vẻ phức tạp. Điểm mấu chốt là hiểu rằng mỗi bước trong luồng logic đều đòi hỏi những thành phần code cụ thể mà bạn sẽ xây dựng theo một thứ tự khác với thứ tự thực thi của chúng.

> **EN:**
> In the following videos, we'll implement tool use step by step, frequently referencing this flow diagram to keep track of which piece we're currently building.

**VI:** Trong các video tiếp theo, chúng ta sẽ triển khai tool use từng bước một, đồng thời thường xuyên đối chiếu lại sơ đồ luồng này để nắm rõ mình đang xây dựng phần nào.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module we are going to discuss tool use. Tools allow Claude to access information from the outside world. Understanding tool use can be a little bit challenging, so in this video I'm going to give you a really soft introduction. We are going to walk through the entire flow of tool use and understand what it's all about. I want to first begin by giving you an example of where Claude can, unfortunately, sometimes hit its limits. Remember, by default Claude only has access to information that was actually trained on. So, in general, it doesn't really have any information about very recent current events. As an example of this, if we had a user making use of our chatbot, ask a question of something like, "What's the weather in San Francisco, California right now?" and sent that off to Claude, we would probably get a response back of something like, "I'm sorry, but I don't have access to up-to-date weather information like that." To fix this and give the user a better response, we can make use of tools.

**VI [00:00]:** Trong học phần này, chúng ta sẽ thảo luận về tool use. Các tool cho phép Claude truy cập thông tin từ thế giới bên ngoài. Việc hiểu về tool use có thể hơi thử thách một chút, nên trong video này tôi sẽ giới thiệu thật nhẹ nhàng để bạn dễ tiếp cận. Chúng ta sẽ đi qua toàn bộ luồng hoạt động của tool use và hiểu rõ bản chất của nó. Trước tiên, tôi muốn bắt đầu bằng một ví dụ cho thấy đôi khi Claude có thể chạm đến giới hạn của mình như thế nào. Hãy nhớ rằng, mặc định Claude chỉ có quyền truy cập vào những thông tin mà nó thực sự đã được huấn luyện. Vì vậy, nhìn chung nó không có thông tin về các sự kiện thời sự mới diễn ra gần đây. Ví dụ, nếu một người dùng sử dụng chatbot của chúng ta và hỏi một câu như "Thời tiết ở San Francisco, California ngay lúc này thế nào?" rồi gửi câu hỏi đó tới Claude, có thể chúng ta sẽ nhận lại phản hồi kiểu như "Tôi xin lỗi, nhưng tôi không có quyền truy cập vào thông tin thời tiết cập nhật như vậy." Để khắc phục điều này và mang lại câu trả lời tốt hơn cho người dùng, chúng ta có thể sử dụng các tool.

> **EN [00:53]:** Let me show you a diagram that's going to break down tools with really simple terminology. And then I'll show you another one that's going to give you an example of how we would solve this specific weather problem. Okay, so here's the entire flow that we're going to eventually implement when we start to make use of tools. We're going to send off an initial request to Claude. We're going to ask a question or maybe give Claude a task. And along with that, we're going to include instructions on how Claude can get some extra data from the outside world. Claude will then take a look at whatever question it was asked or whatever task it was given, and it might decide that it needs to ask for some extra data. So it'll send a response back to us where it asks for some extra data 35 00:01:31,000 --> 00:01:34,510 and it's going to give us some details on exactly what information it needs.

**VI [00:53]:** Hãy để tôi cho bạn xem một sơ đồ phân tích về tool bằng những thuật ngữ cực kỳ đơn giản. Sau đó tôi sẽ cho bạn xem thêm một sơ đồ khác minh họa cách chúng ta giải quyết bài toán thời tiết cụ thể này. Được rồi, đây là toàn bộ luồng mà cuối cùng chúng ta sẽ triển khai khi bắt đầu sử dụng tool. Chúng ta sẽ gửi một yêu cầu ban đầu tới Claude. Chúng ta sẽ đặt một câu hỏi hoặc có thể giao cho Claude một tác vụ. Kèm theo đó, chúng ta sẽ đưa vào các hướng dẫn về cách Claude có thể lấy thêm dữ liệu từ thế giới bên ngoài. Sau đó, Claude sẽ xem xét câu hỏi hoặc tác vụ được giao, và có thể quyết định rằng nó cần yêu cầu thêm một số dữ liệu bổ sung. Vì vậy, nó sẽ gửi lại cho chúng ta một phản hồi yêu cầu thêm dữ liệu và cung cấp thông tin chi tiết về chính xác những gì nó cần.

> **EN [01:35]:** Then on our server, we are going to run a little bit of code that will go and get the information that Claude asked for, and then respond with that on a follow-up request back to Claude. Now Claude has all the information it needs, in theory, to give us a response. So it will generate a final response that will be hopefully augmented or improved by that extra data. Now I'm going to show you the same exact flow, but I'm going to customize each of these little steps for this scenario where a user asks us for some current weather in a particular location. So here's what happened. We would send an initial query off to Claude, and it would include a prompt where the user asks about the weather. And inside of that initial request, we're going to include details on specifically how to retrieve current weather data.

**VI [01:35]:** Tiếp theo, trên server của mình, chúng ta sẽ chạy một đoạn code nhỏ để đi lấy thông tin mà Claude đã yêu cầu, rồi phản hồi lại bằng dữ liệu đó trong một yêu cầu tiếp theo gửi về cho Claude. Lúc này, về mặt lý thuyết, Claude đã có đủ mọi thông tin cần thiết để trả lời chúng ta. Vì vậy, nó sẽ tạo ra một phản hồi cuối cùng được bổ sung và cải thiện nhờ dữ liệu thêm đó. Bây giờ, tôi sẽ cho bạn xem chính xác cùng một luồng đó, nhưng tôi sẽ tùy chỉnh từng bước nhỏ cho kịch bản người dùng hỏi về thời tiết hiện tại ở một địa điểm cụ thể. Quá trình sẽ diễn ra như sau: chúng ta gửi một truy vấn ban đầu tới Claude, trong đó bao gồm một prompt nơi người dùng hỏi về thời tiết. Và bên trong yêu cầu ban đầu đó, chúng ta sẽ đính kèm chi tiết về cách cụ thể để truy xuất dữ liệu thời tiết hiện tại.

> **EN [02:19]:** Claude would take a look at the prompt and decide, "Hey, to answer this question, I need to get some current weather data." It sends a response back to us where we would then run some code that would reach out to some maybe third-party weather API and actually get some live details on what the current weather is for a particular location. Once we have those details from that outside API, we would then make a follow-up request to Claude with that current weather data. And now Claude has all the information it needs. It has the original prompt along with the up-to-date weather data so it can generate a final response and send it back to us. Now, this entire process seems really simple. That's fantastic. And if it seems really confusing, that's totally fine as well.

**VI [02:19]:** Claude sẽ xem xét prompt đó và quyết định: "À, để trả lời câu hỏi này, mình cần lấy một ít dữ liệu thời tiết hiện tại." Nó gửi một phản hồi lại cho chúng ta, và khi đó chúng ta sẽ chạy một đoạn code để gọi tới một API thời tiết bên thứ ba nào đó và lấy thông tin trực tiếp về thời tiết hiện tại cho một địa điểm cụ thể. Khi đã có các chi tiết đó từ API bên ngoài, chúng ta sẽ gửi một yêu cầu tiếp theo tới Claude kèm theo dữ liệu thời tiết hiện tại này. Và bây giờ Claude đã có mọi thông tin nó cần: nó có prompt ban đầu cùng với dữ liệu thời tiết mới nhất, nên có thể tạo ra phản hồi cuối cùng và gửi lại cho chúng ta. Nếu toàn bộ quy trình này trông có vẻ thật đơn giản thì quá tuyệt vời. Còn nếu nó có vẻ hơi rối rắm một chút thì cũng hoàn toàn bình thường thôi.

> **EN [03:02]:** As I mentioned earlier, understanding tool use can be a little bit challenging. And I think one of the reasons for that is that there's a really big disconnect between the order in which things actually occur, so like this diagram you see right here, and the actual code that we write to implement this process. You see, each of these different steps needs to be implemented with some actual code that you and I write. And it turns out that the way we actually often structure our code inside of real projects doesn't quite match this flow. So we end up kind of jumping all over the place. We very often start off by first writing a tool function and then we go up to writing out the JSON schema spec, and then we might actually handle the actual tool use part in a tool result, and then actually go back and make sure that we include the original JSON schema spec with request.

**VI [03:02]:** Như tôi đã đề cập trước đó, việc hiểu về tool use có thể hơi khó khăn một chút. Và tôi nghĩ một trong những lý do là có sự lệch pha rất lớn giữa thứ tự thực tế mà mọi thứ diễn ra — giống như sơ đồ bạn thấy ngay tại đây — với đoạn code thực tế mà chúng ta viết để triển khai quy trình này. Bạn thấy đấy, mỗi bước khác nhau này đều cần được triển khai bằng những đoạn code cụ thể do chính bạn và tôi viết ra. Và hóa ra cách chúng ta thường tổ chức code trong các dự án thực tế lại không khớp hoàn toàn với luồng này. Thế nên chúng ta thường phải nhảy qua nhảy lại khắp nơi. Rất nhiều khi ta bắt đầu bằng việc viết một hàm tool trước, rồi chuyển sang viết đặc tả JSON schema, sau đó mới xử lý phần tool use thực tế trong tool result, rồi lại quay ngược lại để đảm bảo mình đã đính kèm đặc tả JSON schema ban đầu vào yêu cầu.

> **EN [03:48]:** So very often we end up jumping all around as we implement this stuff , and that tends to be a big reason on why this ends up being complicated. So in the coming videos, when we start to implement tool use ourselves in a Jupyter notebook, I'm going to do my best to come back to this diagram rather frequently and make sure it's really clear what piece of the puzzle we are currently implementing. All right, so with that in mind, let's come back in the next video and we're going to start to implement our own tool use pipeline.

**VI [03:48]:** Vì vậy, chúng ta rất thường xuyên phải nhảy cóc qua lại khi triển khai những thứ này, và đó chính là lý do lớn khiến mọi thứ trở nên phức tạp. Do đó, trong các video sắp tới, khi chúng ta bắt đầu tự tay triển khai tool use trong một Jupyter notebook, tôi sẽ cố gắng quay lại đối chiếu với sơ đồ này thường xuyên nhất có thể để đảm bảo bạn thấy thật rõ ràng mình đang triển khai mảnh ghép nào trong bức tranh tổng thể. Rồi, với tinh thần đó, hãy cùng quay lại ở video tiếp theo và bắt đầu triển khai pipeline tool use của riêng chúng ta nhé.
