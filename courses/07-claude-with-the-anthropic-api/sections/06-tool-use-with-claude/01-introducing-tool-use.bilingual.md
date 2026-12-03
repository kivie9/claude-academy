# 6.1 — Introducing tool use
**Tiêu đề (VI):** Giới thiệu về tool use
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287747
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-tool-use.en.md`](./01-introducing-tool-use.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Tools allow Claude to access information from the outside world, extending its capabilities beyond what it learned during training. By default, Claude only knows information from its training data and can't access current events, real-time data, or external systems. Tool use solves this limitation by creating a structured way for Claude to request and receive fresh information.

**VI:** Các tool cho phép Claude truy cập thông tin từ thế giới bên ngoài, mở rộng khả năng vượt ra ngoài những gì mô hình đã học trong quá trình huấn luyện. Mặc định, Claude chỉ biết các thông tin từ dữ liệu huấn luyện và không thể truy cập các sự kiện hiện tại, dữ liệu thời gian thực hay các hệ thống bên ngoài. Tool use giải quyết hạn chế này bằng cách tạo ra một cơ chế có cấu trúc để Claude yêu cầu và tiếp nhận thông tin mới nhất.

## The Problem Without Tools
## Vấn đề khi không có tool

> **EN:**
> When users ask Claude for current information, it hits a wall. For example, if someone asks "What's the weather in San Francisco, California?" Claude has to respond with something like "I'm sorry, but I don't have access to up-to-date weather information."

**VI:** Khi người dùng hỏi Claude về thông tin ở thời điểm hiện tại, mô hình sẽ gặp bế tắc. Ví dụ, nếu ai đó hỏi "Thời tiết ở San Francisco, California hiện tại thế nào?", Claude buộc phải trả lời đại loại như "Xin lỗi, tôi không có quyền truy cập vào thông tin thời tiết cập nhật."

> **EN:**
> This creates a frustrating user experience when people need real-time data that Claude could theoretically help with if it just had access to current information.

**VI:** Điều này gây ra trải nghiệm khó chịu cho người dùng khi họ cần dữ liệu thời gian thực — thứ mà về lý thuyết Claude hoàn toàn có thể hỗ trợ nếu chỉ cần có quyền truy cập vào thông tin hiện tại.

## How Tool Use Works
## Cách thức hoạt động của Tool Use

> **EN:**
> Tool use follows a specific back-and-forth pattern between your application and Claude. Here's the complete flow:

**VI:** Tool use tuân theo một quy trình trao đổi qua lại cụ thể giữa ứng dụng của bạn và Claude. Dưới đây là luồng hoạt động đầy đủ:

> **EN:**
> - Initial Request: You send Claude a question along with instructions on how to get extra data from external sources

**VI:** - Yêu cầu ban đầu: Bạn gửi cho Claude một câu hỏi kèm theo hướng dẫn về cách lấy thêm dữ liệu từ các nguồn bên ngoài

> **EN:**
> - Tool Request: Claude analyzes the question and decides it needs additional information, then asks for specific details about what data it needs

**VI:** - Yêu cầu sử dụng tool: Claude phân tích câu hỏi, xác định rằng mình cần thêm thông tin, rồi yêu cầu cụ thể các chi tiết về dữ liệu cần lấy

> **EN:**
> - Data Retrieval: Your server runs code to fetch the requested information from external APIs or databases

**VI:** - Truy xuất dữ liệu: Server của bạn chạy mã để lấy thông tin được yêu cầu từ các API hoặc cơ sở dữ liệu bên ngoài

> **EN:**
> - Final Response: You send the retrieved data back to Claude, which then generates a complete response using both the original question and the fresh data

**VI:** - Phản hồi cuối cùng: Bạn gửi dữ liệu vừa truy xuất lại cho Claude; sau đó Claude tạo ra câu trả lời hoàn chỉnh dựa trên cả câu hỏi ban đầu lẫn dữ liệu mới nhất

## Weather Example in Practice
## Ví dụ thực tế về thời tiết

> **EN:**
> Let's see how this works with the weather question. The process becomes much more specific:

**VI:** Hãy xem quy trình này vận hành ra sao với câu hỏi về thời tiết. Các bước sẽ trở nên cụ thể hơn nhiều:

> **EN:**
> When a user asks about current weather, you include instructions in your prompt about how to retrieve weather data. Claude recognizes it needs current information and requests weather data for the specific location. Your server then calls a weather API to get real-time conditions and sends that data back to Claude. Finally, Claude combines the fresh weather data with the user's question to provide an accurate, current response.

**VI:** Khi người dùng hỏi về thời tiết hiện tại, bạn đính kèm trong prompt hướng dẫn về cách truy xuất dữ liệu thời tiết. Claude nhận thấy mình cần thông tin hiện tại và yêu cầu dữ liệu thời tiết cho địa điểm cụ thể đó. Tiếp theo, server của bạn gọi một weather API để lấy tình hình thời tiết theo thời gian thực rồi gửi dữ liệu đó lại cho Claude. Cuối cùng, Claude kết hợp dữ liệu thời tiết mới nhất với câu hỏi của người dùng để đưa ra câu trả lời chính xác và cập nhật.

## Key Benefits
## Những lợi ích chính

> **EN:**
> - Real-time Information: Access current data that wasn't available during Claude's training

**VI:** - Thông tin thời gian thực: Truy cập dữ liệu hiện tại vốn không có sẵn trong quá trình huấn luyện Claude

> **EN:**
> - External System Integration: Connect Claude to databases, APIs, and other services

**VI:** - Tích hợp hệ thống bên ngoài: Kết nối Claude với cơ sở dữ liệu, API và các dịch vụ khác

> **EN:**
> - Dynamic Responses: Provide answers based on the latest available information

**VI:** - Phản hồi linh hoạt: Cung cấp câu trả lời dựa trên thông tin mới nhất hiện có

> **EN:**
> - Structured Interaction: Claude knows exactly what information it needs and how to ask for it

**VI:** - Tương tác có cấu trúc: Claude biết chính xác mình cần thông tin gì và cách yêu cầu thông tin đó

> **EN:**
> Tool use transforms Claude from a static knowledge base into a dynamic assistant that can work with live data. This opens up possibilities for building applications that need current information, whether that's weather data, stock prices, database queries, or any other real-time information your users might need.

**VI:** Tool use biến Claude từ một kho tri thức tĩnh thành một trợ lý linh hoạt có thể làm việc với dữ liệu trực tiếp. Điều này mở ra nhiều khả năng để xây dựng các ứng dụng cần thông tin cập nhật, dù đó là dữ liệu thời tiết, giá cổ phiếu, truy vấn cơ sở dữ liệu hay bất kỳ thông tin thời gian thực nào khác mà người dùng của bạn có thể cần.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module, we are going to discuss tool use. Tools allow Claude to access information from the outside world. Now, understanding tool use can be a little bit challenging, so in this video, I'm going to give you a really soft introduction. We are going to walk through the entire flow of tool use and understand what it's all about. I want to first begin by giving you an example of where Claude can, unfortunately, sometimes hit its limits. Remember, by default, Claude only has access to information that was actually trained on. So in general, it doesn't really have any information about very recent current events. As an example of this, if we had a user making use of our chatbot, ask a question of something like, what's the weather in San Francisco, California right now? And so if that off to Claude, we would probably get a response back of something like, I'm sorry, but I don't have access to up to date weather information like that. To fix this and give the user a better response, we can make use of tools.

**VI [00:00]:** Trong học phần này, chúng ta sẽ cùng tìm hiểu về tool use. Các tool cho phép Claude truy cập thông tin từ thế giới bên ngoài. Việc hiểu rõ về tool use có thể hơi thử thách một chút, nên trong video này, mình sẽ giới thiệu cho bạn một cách thật nhẹ nhàng. Chúng ta sẽ đi qua toàn bộ luồng hoạt động của tool use để nắm được bản chất của nó. Trước hết, mình muốn bắt đầu bằng một ví dụ về tình huống mà đáng tiếc là đôi khi Claude chạm tới giới hạn của mình. Hãy nhớ rằng theo mặc định, Claude chỉ tiếp cận được những thông tin mà mô hình thực sự đã được huấn luyện trên đó. Vì vậy nhìn chung, nó gần như không có thông tin gì về các sự kiện mới diễn ra gần đây. Ví dụ, nếu có người dùng đang sử dụng chatbot của chúng ta đặt một câu hỏi đại loại như: thời tiết ở San Francisco, California ngay lúc này thế nào? Và nếu ta gửi thẳng câu hỏi đó cho Claude, rất có thể ta sẽ nhận lại câu trả lời kiểu như: xin lỗi, tôi không có quyền truy cập vào thông tin thời tiết cập nhật như vậy. Để khắc phục điều này và mang lại câu trả lời tốt hơn cho người dùng, chúng ta có thể tận dụng các tool.

> **EN [00:53]:** Let me show you a diagram that's going to break down tools with really simple terminology. And I'll show you another one that's going to give you an example of how we would solve this specific weather problem. OK, so here's the entire flow that we're going to eventually implement when we start to make use of tools. We're going to send off an initial request to Claude. We're going to ask a question or maybe give Claude a task. And along with that, we're going to include instructions on how Claude can get some extra data from the outside world. Claude will then take a look at whatever question it was asked or whatever task it was given, and it might decide that it needs to ask for some extra data. So it'll send a response back to us where it asks for some extra data, and it's going to give us some details on exactly what information it needs. Then on our server, we are going to run a little bit of code that will go in, get the information that Claude asked for, and then respond with that on a follow-up request back to Claude.

**VI [00:53]:** Để mình cho bạn xem một sơ đồ phân tích các tool bằng những thuật ngữ thật đơn giản. Và mình cũng sẽ trình bày thêm một sơ đồ khác minh họa cách chúng ta giải quyết bài toán thời tiết cụ thể này. Được rồi, đây là toàn bộ luồng xử lý mà rồi chúng ta sẽ triển khai khi bắt đầu sử dụng tool. Đầu tiên, chúng ta gửi một yêu cầu ban đầu tới Claude. Chúng ta sẽ đặt một câu hỏi hoặc có thể giao cho Claude một tác vụ. Kèm theo đó, chúng ta cũng đính kèm hướng dẫn về cách Claude có thể lấy thêm dữ liệu từ thế giới bên ngoài. Sau đó, Claude sẽ xem xét câu hỏi được đặt ra hoặc tác vụ được giao, và có thể quyết định rằng mình cần yêu cầu thêm dữ liệu. Vì vậy, nó sẽ gửi lại cho chúng ta một phản hồi yêu cầu cung cấp thêm dữ liệu, đồng thời nêu chi tiết chính xác thông tin mà nó đang cần. Tiếp theo trên server của mình, chúng ta sẽ chạy một đoạn mã nhỏ để đi lấy thông tin mà Claude đã yêu cầu, rồi phản hồi lại thông tin đó cho Claude trong một yêu cầu tiếp nối.

> **EN [01:46]:** Now Claude has all the information it needs in theory to give us a response. So it will generate a final response that will be hopefully augmented or improved by that extra data. Now I'm going to show you the same exact flow, but I'm going to customize each of these little steps for this scenario where a user asks us for some current weather in a particular location. So here's what happened. We would send an initial query off to Claude, and it would include a prompt where the user asks about the weather. And inside of that initial request, we're going to include details on specifically how to retrieve current weather data. Claude would take a look at the prompt and decide, hey, to answer this question, I need to get some current weather data. It send response back to us, where we would then run some code that would reach out to some maybe third party weather API and actually get some live details on what the current weather is for a particular location. Once we have those details from that outside API, we would then make a follow-up request to Claude with that current weather data. And now, Claude has all the information it needs. It has the original prompt along with the up-to-date

**VI [01:46]:** Lúc này, về mặt lý thuyết, Claude đã có đầy đủ thông tin cần thiết để trả lời chúng ta. Do đó, nó sẽ tạo ra phản hồi cuối cùng — kỳ vọng là được bổ sung và cải thiện nhờ phần dữ liệu thêm vào đó. Bây giờ mình sẽ cho bạn xem lại chính xác luồng xử lý đó, nhưng sẽ tùy chỉnh từng bước nhỏ cho kịch bản người dùng hỏi về thời tiết hiện tại ở một địa điểm cụ thể. Vậy điều gì sẽ diễn ra? Chúng ta sẽ gửi một truy vấn ban đầu tới Claude, trong đó bao gồm prompt nơi người dùng hỏi về thời tiết. Và bên trong yêu cầu ban đầu đó, chúng ta sẽ đưa vào thông tin chi tiết về cách cụ thể để truy xuất dữ liệu thời tiết hiện tại. Claude sẽ xem xét prompt và nhận ra rằng: à, để trả lời câu hỏi này, mình cần lấy dữ liệu thời tiết hiện tại. Nó gửi phản hồi lại cho chúng ta, và khi đó ta chạy một đoạn mã kết nối tới một weather API — có thể là của bên thứ ba — để thực sự lấy thông tin trực tiếp về thời tiết hiện tại của địa điểm đó. Một khi đã có các thông tin chi tiết từ API bên ngoài đó, chúng ta sẽ gửi một yêu cầu tiếp nối tới Claude kèm theo dữ liệu thời tiết hiện tại. Và giờ đây, Claude đã có trọn vẹn mọi thông tin mình cần. Nó có prompt ban đầu cùng với thông tin cập nhật về

> **EN [02:50]:** weather data so it can generate a final response and send it back to us.

**VI [02:50]:** dữ liệu thời tiết để có thể tạo ra phản hồi cuối cùng và gửi lại cho chúng ta.
