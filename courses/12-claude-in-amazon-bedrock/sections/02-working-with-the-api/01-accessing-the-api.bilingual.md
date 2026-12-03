# 2.1 — Accessing the API
**Tiêu đề (VI):** Truy cập API
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276716
- **Bản tiếng Anh nguyên gốc:** [`01-accessing-the-api.en.md`](./01-accessing-the-api.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:01

**VI:** 00:01

> **EN:**
> 02:31

**VI:** 02:31

> **EN:**
> When building applications with AI models, you need to understand the flow of data from user input to AI-generated response. Let's walk through how this works with AWS Bedrock and see what happens behind the scenes of a typical chat application.

**VI:** Khi xây dựng ứng dụng với các mô hình AI, bạn cần hiểu rõ luồng dữ liệu từ đầu vào của người dùng đến phản hồi do AI tạo ra. Hãy cùng tìm hiểu cách cơ chế này hoạt động với AWS Bedrock và xem điều gì thực sự diễn ra phía sau một ứng dụng trò chuyện thông thường.

## How Chat Applications Work
## Cách thức hoạt động của ứng dụng trò chuyện

> **EN:**
> Imagine you're building a web app with a simple chat interface. A user types "Define quantum computing" and clicks send. Here's what actually happens:

**VI:** Hãy hình dung bạn đang xây dựng một ứng dụng web với giao diện trò chuyện đơn giản. Người dùng nhập "Định nghĩa điện toán lượng tử" và nhấn gửi. Dưới đây là những gì thực sự diễn ra:

> **EN:**
> The user sees a clean interface, but there's a whole system working behind the scenes to generate that response.

**VI:** Người dùng chỉ nhìn thấy một giao diện gọn gàng, nhưng phía sau đó là cả một hệ thống đang vận hành để tạo ra phản hồi.

## The Request Flow
## Luồng xử lý request

> **EN:**
> When a user submits text, here's the journey that message takes:

**VI:** Khi người dùng gửi văn bản, đây là hành trình của tin nhắn đó:

> **EN:**
> - User submits their message through your web interface

**VI:** - Người dùng gửi tin nhắn qua giao diện web của bạn

> **EN:**
> - Your server receives the request containing that text

**VI:** - Server của bạn nhận được request chứa văn bản đó

> **EN:**
> - Your server uses the Bedrock client to make a request to AWS Bedrock

**VI:** - Server của bạn dùng Bedrock client để gửi một request tới AWS Bedrock

> **EN:**
> - The request includes the user message and a model ID (like Claude Haiku or Claude Sonnet)

**VI:** - Request này bao gồm user message (tin nhắn người dùng) và một model ID (như Claude Haiku hoặc Claude Sonnet)

> **EN:**
> - The chosen model processes the request and generates text

**VI:** - Mô hình được chọn sẽ xử lý request và sinh ra văn bản phản hồi

> **EN:**
> - AWS Bedrock sends back an assistant message containing the generated response

**VI:** - AWS Bedrock gửi trả lại một assistant message (tin nhắn trợ lý) chứa phản hồi vừa tạo

> **EN:**
> - Your server forwards this response back to the user's browser

**VI:** - Server của bạn chuyển tiếp phản hồi này về trình duyệt của người dùng

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module, we're going to understand how to access Claude models through AWS Bedrock and use them to generate some amount of text. To get started, I want to walk you through a small example app, a straightforward, standard chatbot application. So let's imagine that you are making a web app and you want to show a chat interface to a user, where a user can enter in some message and then click on send. Whenever they do so, their expectation is that some response is going to just magically appear. But let's examine what's going on behind the scenes to actually make this happen. Whenever user submits some text, a request containing that text is going to be made to your server. Your server is then going to use the Bedrock client to make a request to the AWS Bedrock service, where the Anthropic models are actually hosted. In this request made to the Bedrock service, we'll include something called a user message, which contains the text the user submitted, and a model ID, which specifies which model we want to run. The chosen model is going to run, it's going to generate some text, and it's going to be sent back to your server inside of something called an assistant message. Your

**VI [00:00]:** Trong học phần này, chúng ta sẽ tìm hiểu cách truy cập các mô hình Claude thông qua AWS Bedrock và sử dụng chúng để sinh văn bản. Để bắt đầu, tôi sẽ dẫn bạn đi qua một ứng dụng ví dụ nhỏ — một ứng dụng chatbot tiêu chuẩn, đơn giản. Hãy tưởng tượng bạn đang xây dựng một ứng dụng web và muốn hiển thị giao diện trò chuyện cho người dùng, nơi họ có thể nhập tin nhắn rồi nhấn gửi. Mỗi khi họ làm vậy, họ kỳ vọng câu trả lời sẽ tự động xuất hiện như có phép màu. Nhưng hãy cùng xem điều gì thực sự diễn ra phía sau để làm được điều đó. Mỗi khi người dùng gửi một đoạn văn bản, một request chứa đoạn văn bản đó sẽ được gửi đến server của bạn. Tiếp theo, server của bạn sẽ dùng Bedrock client để gửi request tới dịch vụ AWS Bedrock, nơi các mô hình của Anthropic thực sự được lưu trữ và vận hành. Trong request gửi tới dịch vụ Bedrock này, chúng ta sẽ đính kèm thứ gọi là user message (tin nhắn người dùng), chứa văn bản mà người dùng đã gửi, cùng với một model ID để chỉ định mô hình chúng ta muốn chạy. Mô hình được chọn sẽ chạy, sinh ra một đoạn văn bản, rồi gửi trả lại server của bạn bên trong thứ gọi là assistant message (tin nhắn trợ lý).

> **EN [01:05]:** server can then take that generated text and send it back down to the browser where it can be rendered on the screen for the user to view. Now, in this section of the course, we're going to be entirely focused on this communication layer between this bedrock client and the bedrock service. We're going to investigate how to make API requests, how to access generated text, and discover some common design patterns along the way. Before we move on, I want to clarify a common point of confusion, specifically the difference between the bedrock API and the Anthropic API. First, a very quick review. Earlier on inside this course, we discussed the Claude Sonnet and the Claude High-Q models. These models are responsible for the actual computational work that is done to generate some amount of text. The Claude family of models are currently hosted through two different services, AWS Bedrock and the official Anthropic API.

**VI [01:05]:** Sau đó, server của bạn có thể lấy phần văn bản được tạo đó và gửi xuống trình duyệt để hiển thị lên màn hình cho người dùng xem. Trong phần này của khóa học, chúng ta sẽ tập trung hoàn toàn vào lớp giao tiếp giữa Bedrock client và dịch vụ Bedrock. Chúng ta sẽ tìm hiểu cách thực hiện các API request, cách truy cập phần văn bản được tạo ra, đồng thời khám phá một số design pattern (mẫu thiết kế) phổ biến trong quá trình đó. Trước khi đi tiếp, tôi muốn làm rõ một điểm dễ gây nhầm lẫn, cụ thể là sự khác biệt giữa Bedrock API và Anthropic API. Trước hết, hãy ôn lại thật nhanh. Ở phần trước của khóa học, chúng ta đã nói về các mô hình Claude Sonnet và Claude Haiku. Những mô hình này chịu trách nhiệm thực hiện phần tính toán thực tế để sinh ra văn bản. Dòng mô hình Claude hiện được cung cấp thông qua hai dịch vụ khác nhau là AWS Bedrock và Anthropic API chính thức.

> **EN [02:00]:** If you're inside this course, you're going to be using the Claude family models for the AWS Bedrock service. Now here's the point you really need to be aware of. These truly are different services. They're accessed through different SDKs. They have different sources of documentation. So whenever you are looking up documentation or trying to understand how to use a model, just be sure that you're looking at resources specifically for AWS Bedrock. So now that we've cleared up that point of confusion, let's move on to making our first request to Bedrock in the next video.

**VI [02:00]:** Trong khóa học này, bạn sẽ sử dụng các mô hình thuộc dòng Claude thông qua dịch vụ AWS Bedrock. Và đây là điểm bạn thực sự cần lưu ý: đây hoàn toàn là hai dịch vụ khác nhau. Chúng được truy cập thông qua các SDK khác nhau và có các nguồn tài liệu riêng biệt. Vì vậy, mỗi khi bạn tra cứu tài liệu hay tìm hiểu cách sử dụng một mô hình, hãy chắc chắn rằng bạn đang xem đúng tài liệu dành riêng cho AWS Bedrock. Vậy là chúng ta đã giải tỏa xong điểm dễ nhầm lẫn này; trong video tiếp theo, hãy cùng thực hiện request đầu tiên tới Bedrock.
